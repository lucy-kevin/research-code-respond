import { describe, it, afterEach } from "node:test";
import assert from "node:assert/strict";
import {
  canSendNewsletter,
  chunk,
  escapeHtml,
  newsletterSecret,
  pendingRecipients,
  postEmailHtml,
  unsubscribeToken,
} from "../src/lib/newsletter";

describe("unsubscribeToken", () => {
  const secret = "test-secret";

  it("is stable for the same email", () => {
    assert.equal(
      unsubscribeToken("a@example.org", secret),
      unsubscribeToken("a@example.org", secret)
    );
  });

  it("ignores case and surrounding spaces", () => {
    assert.equal(
      unsubscribeToken("  A@Example.org ", secret),
      unsubscribeToken("a@example.org", secret)
    );
  });

  it("changes with the email and with the secret", () => {
    const base = unsubscribeToken("a@example.org", secret);
    assert.notEqual(base, unsubscribeToken("b@example.org", secret));
    assert.notEqual(base, unsubscribeToken("a@example.org", "other"));
  });
});

describe("newsletterSecret", () => {
  const original = process.env.NEWSLETTER_SECRET;
  const originalService = process.env.SUPABASE_SERVICE_ROLE_KEY;

  afterEach(() => {
    if (original === undefined) delete process.env.NEWSLETTER_SECRET;
    else process.env.NEWSLETTER_SECRET = original;
    if (originalService === undefined) delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    else process.env.SUPABASE_SERVICE_ROLE_KEY = originalService;
  });

  it("does not fall back to the service-role key", () => {
    delete process.env.NEWSLETTER_SECRET;
    process.env.SUPABASE_SERVICE_ROLE_KEY = "service-key";
    assert.equal(newsletterSecret(), null);
  });

  it("uses NEWSLETTER_SECRET when set", () => {
    process.env.NEWSLETTER_SECRET = "abc";
    assert.equal(newsletterSecret(), "abc");
  });
});

describe("escapeHtml", () => {
  it("escapes the five HTML-significant characters", () => {
    assert.equal(
      escapeHtml(`<script>"x" & 'y'</script>`),
      "&lt;script&gt;&quot;x&quot; &amp; &#39;y&#39;&lt;/script&gt;"
    );
  });
});

describe("postEmailHtml", () => {
  it("escapes title and excerpt so admin content cannot inject markup", () => {
    const html = postEmailHtml({
      title: `<img src=x onerror=alert(1)>`,
      excerpt: `"quoted" <b>bold</b>`,
      postUrl: "https://example.org/blog/a",
      unsubscribeUrl: "https://example.org/api/unsubscribe?x=1&y=2",
    });
    assert.ok(!html.includes("<img src=x"));
    assert.ok(!html.includes("<b>bold</b>"));
    assert.ok(html.includes("&lt;img src=x onerror=alert(1)&gt;"));
    assert.ok(html.includes("x=1&amp;y=2"));
  });
});

describe("pendingRecipients (resume logic)", () => {
  it("skips people already in the send log", () => {
    const pending = pendingRecipients(
      ["a@x.org", "b@x.org", "c@x.org"],
      new Set(["b@x.org"])
    );
    assert.deepEqual(pending, ["a@x.org", "c@x.org"]);
  });

  it("normalises case and removes duplicates", () => {
    const pending = pendingRecipients(["A@x.org", "a@x.org ", "", "b@x.org"], new Set());
    assert.deepEqual(pending, ["a@x.org", "b@x.org"]);
  });

  it("returns nothing when everyone has been sent to", () => {
    assert.deepEqual(
      pendingRecipients(["a@x.org"], new Set(["a@x.org"])),
      []
    );
  });

  it("a retry after a failed batch only covers the remainder", () => {
    const all = Array.from({ length: 250 }, (_, i) => `user${i}@x.org`);
    const firstRun = chunk(pendingRecipients(all, new Set()), 100);
    // Batch 1 succeeded and was logged; batch 2 failed.
    const logged = new Set(firstRun[0]);
    const retry = pendingRecipients(all, logged);
    assert.equal(retry.length, 150);
    assert.equal(retry[0], "user100@x.org");
  });
});

describe("chunk", () => {
  it("splits into batches of at most the given size", () => {
    assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  });

  it("returns no batches for an empty list", () => {
    assert.deepEqual(chunk([], 100), []);
  });

  it("rejects a size below 1", () => {
    assert.throws(() => chunk([1], 0));
  });
});

describe("canSendNewsletter (role check)", () => {
  it("allows admins and editors only", () => {
    assert.equal(canSendNewsletter("admin"), true);
    assert.equal(canSendNewsletter("editor"), true);
    assert.equal(canSendNewsletter("viewer"), false);
    assert.equal(canSendNewsletter(null), false);
    assert.equal(canSendNewsletter(undefined), false);
    assert.equal(canSendNewsletter(""), false);
  });
});
