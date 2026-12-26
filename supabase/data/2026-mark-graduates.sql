-- Marks the 24 graduates of the 2026 bootcamp in the live fellows table.
-- Run once in the Supabase SQL Editor, after the 2026-12-26 migrations.
-- Matches by exact name, as stored in the database.
-- Verify afterwards: select count(*) from public.fellows where graduated; -- expect 24

update public.fellows set graduated = true, cohort = '2026', problem = 'Lack of real-time referral coordination for vulnerable youth services' where name = 'Abraham Woldeselassie';
update public.fellows set graduated = true, cohort = '2026', problem = 'Inaccessible SRHR services for adolescent girls and young women' where name = 'Abubakar Diallo';
update public.fellows set graduated = true, cohort = '2026', problem = 'GBV survivors cannot locate safe shelters in real time' where name = 'Abubakar Sadiq Adamu';
update public.fellows set graduated = true, cohort = '2026', problem = 'Language barriers preventing refugees from accessing services' where name = 'Aisha Elfaki Mohamedalamin Elabass';
update public.fellows set graduated = true, cohort = '2026', problem = 'Mobile money fraud via WhatsApp account takeover' where name = 'Anxious Nankunda';
update public.fellows set graduated = true, cohort = '2026', problem = 'Inaccessible SRHR services for adolescent girls and young women' where name = 'Collins Bebeth Ifunanyachi';
update public.fellows set graduated = true, cohort = '2026', problem = 'Inaccessible SRHR services for adolescent girls and young women' where name = 'Denis Njoroge Wanjiru';
update public.fellows set graduated = true, cohort = '2026', problem = 'GBV survivors cannot locate safe shelters in real time' where name = 'Doreen Luhanga';
update public.fellows set graduated = true, cohort = '2026', problem = 'Absence of culturally appropriate mental health first aid resources' where name = 'Faiza Aminu';
update public.fellows set graduated = true, cohort = '2026', problem = 'Language barriers preventing refugees from accessing services' where name = 'Isaac Junior Gazemba Ovita';
update public.fellows set graduated = true, cohort = '2026', problem = 'Inaccessible SRHR services for adolescent girls and young women' where name = 'Joy Chepkorir Bett';
update public.fellows set graduated = true, cohort = '2026', problem = 'GBV survivors cannot locate safe shelters in real time' where name = 'Keziah Wanjiru';
update public.fellows set graduated = true, cohort = '2026', problem = 'Mobile money fraud via WhatsApp account takeover' where name = 'Kiconco Precious Kellen';
update public.fellows set graduated = true, cohort = '2026', problem = 'Language barriers preventing refugees from accessing services' where name = 'Lauriane Mbagdje Dorenan';
update public.fellows set graduated = true, cohort = '2026', problem = 'Inaccessible SRHR services for adolescent girls and young women' where name = 'Lvy Oguye';
update public.fellows set graduated = true, cohort = '2026', problem = 'Language barriers preventing refugees from accessing services' where name = 'Mekhoa Dehli Zhou';
update public.fellows set graduated = true, cohort = '2026', problem = 'Lack of real-time referral coordination for vulnerable youth services' where name = 'Nakasozi Scholastic';
update public.fellows set graduated = true, cohort = '2026', problem = 'GBV survivors cannot locate safe shelters in real time' where name = 'Omonigho Esther Jackson';
update public.fellows set graduated = true, cohort = '2026', problem = 'Language barriers preventing refugees from accessing services' where name = 'Ovayo Mzizi';
update public.fellows set graduated = true, cohort = '2026', problem = 'Absence of culturally appropriate mental health first aid resources' where name = 'Palesa Emily Thetele';
update public.fellows set graduated = true, cohort = '2026', problem = 'Mobile money fraud via WhatsApp account takeover' where name = 'Praise Akenroye Oluwafiyinsola';
update public.fellows set graduated = true, cohort = '2026', problem = 'Absence of culturally appropriate mental health first aid resources' where name = 'Rets''epile Mohlalefi';
update public.fellows set graduated = true, cohort = '2026', problem = 'Lack of real-time referral coordination for vulnerable youth services' where name = 'Rolanda Apusyine Azeem';
update public.fellows set graduated = true, cohort = '2026', problem = 'Lack of real-time referral coordination for vulnerable youth services' where name = 'Sindrella Acen';

-- Check: should return 24
select count(*) as graduates from public.fellows where graduated;
