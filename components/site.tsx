'use client';
import {useCallback,useEffect,useState} from 'react';
import {base,homeHref,langPath,pageHref} from '@/lib/base';
import {departments,industries,languages,t,Lang} from '@/lib/content';
import {solutionChoices} from '@/lib/solution-choices';
import type {PageData} from '@/lib/page-data';
import {contacts} from '@/lib/contacts';
import {money,prices,type PriceKey} from '@/lib/pricing';
import {copyFn,sectionLabel,siteCopy} from '@/lib/site-copy';
import {Header} from '@/components/praxen/header';
import {Hero,Marquee,Results} from '@/components/praxen/home';
import {CaseExamples,DepartmentsGrid,Formats,IndustriesGrid,InnerHero,Process,SolutionExamples,Trust} from '@/components/praxen/inner';
import {DetailAnswer,DetailHero,IndustryDepartments,PilotSteps,Related,Scenarios,Tested} from '@/components/praxen/detail';
import {Contact,Faq} from '@/components/praxen/contact';
import {Icon} from '@/components/praxen/icon';
import {AuditReport,Calculator,Partners} from '@/components/praxen/growth';
import {BookingEmbed} from '@/components/booking';
import {LeadPopup} from '@/components/praxen/lead-popup';
import {CookieOffset} from '@/components/cookie-offset';
import {Privacy} from '@/components/praxen/privacy';
import {About,Security,aboutLabel,securityLabel} from '@/components/praxen/company';
import {BlogList,GeArticle,RelatedArticles,blogLabel} from '@/components/praxen/blog';
import {Quiz} from '@/components/praxen/quiz';
import {Team} from '@/components/praxen/team';
import {Flag,MotionRoot,Wordmark,scrollToId} from '@/components/praxen/ui';
import type {X} from '@/components/praxen/types';
import {pageJsonLd} from '@/lib/page-jsonld';
import {geFaq} from '@/lib/ge-faq';
import {ChatbotPage,chatbotLabel} from '@/components/praxen/chatbot';

type Props={lang?:Lang;section?:string;slug?:string;data?:PageData};
// Department and industry pages where a chatbot is the usual first step: they also link to the chatbot page.
const chatbotTopics=['support','sales','hotels','clinics','restaurants','retail'];

export default function Site({lang='en',section='home',slug,data={}}:Props){
 const c=copyFn(lang);
 const profile=data.profile;
 const ent=slug?(industries.find(i=>i.slug===slug)||departments.find(i=>i.slug===slug)):undefined;
 const isDetail=!!(profile&&ent),isHome=section==='home'&&!isDetail,isPrivacy=section==='privacy',isPartners=section==='partners',isCompany=section==='about'||section==='security',isBlog=section==='blog',isChatbot=section==='chatbot',isList=!isHome&&!isDetail&&!isPrivacy&&!isPartners&&!isCompany&&!isBlog&&!isChatbot;
 const post=isBlog&&slug?data.post:undefined;
 const s=siteCopy(c,isDetail?slug:undefined);
 const root=homeHref(lang),link=(p:string)=>pageHref(lang,p);
 const rest=(section==='home'?'':'/'+section)+(slug?'/'+slug:'');
 const [context,setContext]=useState(ent?t(ent.name,lang):'');
 const [menu,setMenu]=useState(false),[sticky,setSticky]=useState(false);
 useEffect(()=>{
  // Phones: the sticky bar waits until the first screen is scrolled past, so it never covers the hero.
  const onScroll=()=>setSticky(window.scrollY>(window.innerWidth>600?480:window.innerHeight));onScroll();
  window.addEventListener('scroll',onScroll,{passive:true});return()=>window.removeEventListener('scroll',onScroll);
 },[]);
 const toContact=useCallback((e?:React.MouseEvent)=>{e?.preventDefault();setMenu(false);setTimeout(()=>scrollToId('contact'),20)},[]);
 const go=(value:string)=>{setContext(value);setMenu(false);setTimeout(()=>scrollToId('contact'),30)};
 const x:X={lang,c,s,link,go,toContact,data};

 const ov=data.ov;
 // Prices from lib/pricing.ts (owner, 23 November 2026): chatbot packages are launch + monthly, projects are «from» prices.
 const pr=(k:PriceKey)=>money(prices[k],'gel')+' ('+money(prices[k],'usd')+')';
 const prEn=(k:PriceKey)=>prices[k].gel.toLocaleString('en-GB')+' ₾ ($'+prices[k].usd.toLocaleString('en-GB')+')';
 const costAnswer=c(`Чат-бот Start — ${pr('chatStart')} за запуск и ${pr('chatStartMonth')} в месяц, чат-бот с CRM — ${pr('chatCrm')} и ${pr('chatCrmMonth')} в месяц. Автоматизация процесса — от ${pr('implementation')}, разработка решения — от ${pr('development')}, обучение команды — от ${pr('training')}. Сопровождение: базовое — ${pr('support')} в месяц, активное — ${pr('supportActive')}. В проектах токены ИИ и серверы оплачиваются провайдерам напрямую, на ваших аккаунтах. Аудит бесплатный, цену пилота фиксируем до старта работ.`,`Chatbot Start: ${prEn('chatStart')} to launch plus ${prEn('chatStartMonth')} a month; chatbot with CRM: ${prEn('chatCrm')} plus ${prEn('chatCrmMonth')} a month. Process automation from ${prEn('implementation')}, custom development from ${prEn('development')}, team training from ${prEn('training')}. Maintenance costs ${prEn('support')} a month at the basic level or ${prEn('supportActive')} at the active level. On projects, AI tokens and servers are paid directly to the providers, on your accounts. The audit is free, and we fix the pilot price before work begins.`,`ჩატბოტი Start — ${pr('chatStart')} გაშვებისთვის და ${pr('chatStartMonth')} თვეში; ჩატბოტი CRM‑ით — ${pr('chatCrm')} და ${pr('chatCrmMonth')} თვეში. პროცესის ავტომატიზაცია — ${money(prices.implementation,'gel')}‑დან (${money(prices.implementation,'usd')}), ინდივიდუალური შემუშავება — ${money(prices.development,'gel')}‑დან (${money(prices.development,'usd')}), გუნდის სწავლება — ${money(prices.training,'gel')}‑დან (${money(prices.training,'usd')}). მომსახურება: საბაზო — ${pr('support')} თვეში, აქტიური — ${pr('supportActive')} თვეში. პროექტებში AI ტოკენებსა და სერვერებს პირდაპირ პროვაიდერებს უხდით, თქვენს ანგარიშებზე. აუდიტი უფასოა, პილოტის ფასს სამუშაოს დაწყებამდე ვაფიქსირებთ.`);
 const aboutFaq:[string,string]=[c('Что такое Praxen AI?','What is Praxen AI?','რა არის Praxen AI?'),c('Praxen AI — компания по внедрению искусственного интеллекта в бизнес в Грузии. Мы делаем ИИ-ассистентов и чат-ботов для WhatsApp, Telegram и сайта, внедряем ИИ-агентов, которые заполняют CRM и обрабатывают документы, и обучаем сотрудников работе с нейросетями. Мы находимся в Батуми и работаем с компаниями в Тбилиси и по всей Грузии, очно и удалённо, на грузинском, английском и русском. Начинаем с бесплатного аудита. Чат-бот — от '+money(prices.chatStart,'gel')+' за запуск и '+money(prices.chatStartMonth,'gel')+' в месяц, обучение команды — от '+money(prices.training,'gel')+', автоматизация процесса — от '+money(prices.implementation,'gel')+', пилот на одном процессе — от 2 недель.','Praxen AI is an AI implementation company in Georgia. We build AI assistants and chatbots for WhatsApp, Telegram and websites, deploy AI agents that update your CRM and process documents, and train teams to use AI. Based in Batumi, we work with companies in Tbilisi and across Georgia, on site and remotely, in Georgian, English and Russian. Every project starts with a free audit. A chatbot starts at '+money(prices.chatStart,'gel')+' to launch plus '+money(prices.chatStartMonth,'gel')+' a month, team training at '+money(prices.training,'gel')+', process automation at '+money(prices.implementation,'gel')+', and a pilot on one workflow takes from 2 weeks.','Praxen AI არის ხელოვნური ინტელექტის ბიზნესში დანერგვის კომპანია საქართველოში. ვქმნით AI ასისტენტებსა და ჩატბოტებს WhatsApp‑ისთვის, Telegram‑ისთვის და საიტისთვის, ვნერგავთ AI აგენტებს, რომლებიც ავსებენ CRM‑ს და ამუშავებენ დოკუმენტებს, და ვასწავლით თანამშრომლებს AI‑ით მუშაობას. ვართ ბათუმში და ვმუშაობთ კომპანიებთან თბილისსა და მთელ საქართველოში, ადგილზე და დისტანციურად, ქართულ, ინგლისურ და რუსულ ენებზე. ვიწყებთ უფასო აუდიტით. ჩატბოტი — '+money(prices.chatStart,'gel')+'‑დან და '+money(prices.chatStartMonth,'gel')+' თვეში, გუნდის სწავლება — '+money(prices.training,'gel')+'‑დან, პროცესის ავტომატიზაცია — '+money(prices.implementation,'gel')+'‑დან, პილოტი ერთ პროცესზე — 2 კვირიდან.')];
 // A question people ask in Google ("People also ask"), see SEMANTIC-CORE.md.
 const agentFaq:[string,string]=[c('Как внедрить ИИ-агента в бизнес?','How do we bring an AI agent into the business?','როგორ დავნერგოთ AI აგენტი ბიზნესში?'),c('Начинаем с одного процесса, где много повторяющейся работы и есть понятная метрика: заявки, ответы клиентам или документы. На бесплатном аудите выбираем процесс и точки проверки. Затем 2–4 недели агент работает на ваших реальных данных: сначала предлагает действия сотруднику, потом выполняет их сам. Если пилот достиг метрики, подключаем следующие процессы.','We start with one workflow that has a lot of repetitive work and a clear metric: enquiries, customer replies or documents. The free audit picks the workflow and the review points. Then the agent works on your real data for 2–4 weeks, first suggesting actions to staff, then carrying them out itself. If the pilot hits its metric, we connect the next workflows.','ვიწყებთ ერთი პროცესით, სადაც ბევრი განმეორებადი სამუშაოა და მკაფიო მეტრიკა: მოთხოვნები, კლიენტებთან მიმოწერა ან დოკუმენტები. უფასო აუდიტზე ვირჩევთ პროცესს და შემოწმების წერტილებს. შემდეგ 2–4 კვირა აგენტი თქვენს რეალურ მონაცემებზე მუშაობს: ჯერ თანამშრომელს სთავაზობს მოქმედებებს, შემდეგ თავად ასრულებს. თუ პილოტმა მეტრიკას მიაღწია, შემდეგ პროცესებს ვაკავშირებთ.')];
 const genFaq:[string,string][]=[aboutFaq,[c('Сколько стоит внедрение?','How much does implementation cost?','რა ღირს დანერგვა?'),costAnswer],agentFaq,[c('Можно заказать только обучение?','Can we book training only?','შეიძლება მხოლოდ სწავლება?'),c('Да. Обучение — самостоятельная услуга. Программу строим вокруг задач вашей команды.','Yes. Training is a standalone service built around your team’s tasks.','დიახ. სწავლება დამოუკიდებელი მომსახურებაა თქვენი გუნდის ამოცანებზე.')],[c('Придётся менять наши системы?','Will we need to replace our systems?','სისტემების შეცვლა დაგვჭირდება?'),c('Сначала изучим текущие инструменты. Возможность интеграции зависит от их функций и доступов.','We assess your existing tools first. Integration depends on their capabilities and available access.','ჯერ ვსწავლობთ არსებულ ინსტრუმენტებს. ინტეგრაცია მათ შესაძლებლობებზეა დამოკიდებული.')],[c('Что, если ИИ ошибётся?','What if AI makes a mistake?','თუ AI შეცდება?'),c('Заранее определим точки проверки, протестируем типовые и сложные ситуации. Важные решения остаются за сотрудником.','We define review points and test routine and difficult scenarios. Important decisions remain with your people.','ვადგენთ შემოწმების წერტილებს. მნიშვნელოვანი გადაწყვეტილებები თანამშრომელთან რჩება.')],[c('На каких языках проходит работа?','Which languages can we work in?','რომელ ენებზე ვმუშაობთ?'),c('Проектируем решения для общения на грузинском, английском и русском. Качество ответов проверяем на ваших сценариях. Обучение команды проводим на русском и английском; грузинский формат согласуем отдельно.','We design solutions for Georgian, English and Russian and evaluate answers on your use cases. Team training is available in Russian and English; Georgian delivery is agreed separately.','კონსულტაცია და სწავლება ხელმისაწვდომია რუსულად და ინგლისურად. ქართულ ენაზე მუშაობა შეთანხმდება პროექტის მიხედვით.')]];
 const deptFaq:[string,string][]=[
  [c('С какого отдела лучше начать?','Which department should we start with?','რომელი განყოფილებით დავიწყოთ?'),c('С того, где много повторяющихся обращений или документов и есть понятная метрика: обычно это продажи, поддержка или бэк-офис. На аудите сравним варианты по эффекту и сложности.','Where there are many repetitive requests or documents and a clear metric — usually sales, support or the back office. The audit compares options by impact and effort.','იქ, სადაც ბევრი განმეორებადი მოთხოვნა ან დოკუმენტია და მკაფიო მეტრიკა — ჩვეულებრივ გაყიდვები, მხარდაჭერა ან ბექ‑ოფისი.')],
  [c('Как масштабировать ИИ на другие отделы?','How do we scale AI to other departments?','როგორ გავავრცელოთ AI სხვა განყოფილებებზე?'),c('Первый пилот закладывает базу знаний, интеграции и правила доступа. Следующие отделы подключаются к ним, поэтому каждое новое внедрение быстрее и дешевле.','The first pilot sets up the knowledge base, integrations and access rules. Other teams plug into them, so each next rollout is faster and cheaper.','პირველი პილოტი ქმნის ცოდნის ბაზას, ინტეგრაციებსა და წვდომის წესებს. შემდეგი განყოფილებები მათ უერთდება.')],
  [c('Нужна ли отдельная система для каждого отдела?','Do we need a separate system per department?','საჭიროა ცალკე სისტემა თითოეული განყოფილებისთვის?'),c('Нет. Ассистенты работают на общей платформе с разграничением прав, а интерфейс для отдела — привычный: CRM, helpdesk или мессенджер.','No. Assistants share one platform with role-based access, while each team keeps its familiar interface — CRM, helpdesk or messenger.','არა. ასისტენტები მუშაობენ ერთ პლატფორმაზე როლური წვდომით, ინტერფეისი კი ნაცნობია — CRM, helpdesk ან მესენჯერი.')],
  [c('Сколько стоит внедрение?','How much does implementation cost?','რა ღირს დანერგვა?'),costAnswer],
  [c('Кто поддерживает решение после запуска?','Who supports the solution after launch?','ვინ უჭერს მხარს გაშვების შემდეგ?'),c('Решение работает на ваших аккаунтах и серверах: токены ИИ и инфраструктуру вы оплачиваете провайдерам напрямую. Мы передаём доступы, код и инструкции и обучаем ответственных. Базовое сопровождение — '+money(prices.support,'gel')+' в месяц: следим за работой и исправляем сбои в согласованном объёме. Активное — '+money(prices.supportActive,'gel')+' в месяц: к этому добавляются разбор качества ответов, обновление базы и до 3 часов улучшений.','The solution runs on your accounts and servers: you pay AI tokens and infrastructure directly to the providers. We hand over access, code and instructions and train the owners. Basic maintenance costs '+money(prices.support,'gel')+' a month: we monitor the solution and fix failures within an agreed scope. Active maintenance costs '+money(prices.supportActive,'gel')+' a month and adds quality reviews, knowledge base updates and up to 3 hours of improvements.','გადაწყვეტა თქვენს ანგარიშებსა და სერვერებზე მუშაობს: AI ტოკენებსა და ინფრასტრუქტურას პირდაპირ პროვაიდერებს უხდით. გადავცემთ წვდომებს, კოდს და ინსტრუქციებს და ვასწავლით პასუხისმგებლებს. საბაზო მომსახურება — '+money(prices.support,'gel')+' თვეში: ვაკვირდებით მუშაობას და ვასწორებთ გაუმართაობებს შეთანხმებულ მოცულობაში. აქტიური — '+money(prices.supportActive,'gel')+' თვეში: ამას ემატება პასუხების ხარისხის ანალიზი, ბაზის განახლება და გაუმჯობესების 3 საათამდე.')]
 ];
 const partnerFaq:[string,string][]=[[c('Сколько я получу?','How much will I earn?','რამდენს მივიღებ?'),c('30% с суммы первого контракта клиента и 20% со всех его дальнейших оплат, пока мы с ним работаем. Если вы привели к нам другого партнёра, получаете 5% с его сделок. Условия фиксируем в партнёрском договоре.','30% of the client’s first contract and 20% of every later payment for as long as we work with them. If you bring in another partner, you earn 5% of their deals. The terms are fixed in a partner agreement.','30% კლიენტის პირველი კონტრაქტიდან და 20% მისი ყველა შემდგომი გადახდიდან, სანამ მასთან ვმუშაობთ. თუ სხვა პარტნიორს მოიყვანთ, მიიღებთ 5%-ს მისი გარიგებებიდან. პირობებს პარტნიორულ ხელშეკრულებაში ვაფიქსირებთ.')],[c('Нужно ли платить за участие?','Is there a fee to join?','მონაწილეობა ფასიანია?'),c('Нет. Вступительного взноса нет: вы получаете деньги только с оплат клиентов.','No. There is no entry fee: you only earn from client payments.','არა. გაწევრიანების გადასახადი არ არის: შემოსავალს მხოლოდ კლიენტების გადახდებიდან იღებთ.')],[c('Нужно ли разбираться в ИИ?','Do I need to know AI?','AI‑ში უნდა ვერკვეოდე?'),c('Нет. Достаточно знать задачи клиента. Аудит, расчёт и внедрение берём на себя, а вам даём презентации для клиентов.','No. Knowing the client’s needs is enough. We handle the audit, estimate and delivery and give you presentations for your clients.','არა. საკმარისია კლიენტის ამოცანების ცოდნა. აუდიტს, გათვლასა და დანერგვას ჩვენ ვაკეთებთ, თქვენ კი კლიენტებისთვის პრეზენტაციებს გაძლევთ.')],[c('Можно работать под нашим брендом?','Can you deliver under our brand?','შეიძლება ჩვენი ბრენდით?'),c('Да, для агентств и интеграторов делаем внедрения под вашим брендом. Условия обсуждаем отдельно.','Yes, for agencies and integrators we deliver under your brand. Terms are agreed separately.','დიახ, სააგენტოებისა და ინტეგრატორებისთვის ვმუშაობთ თქვენი ბრენდით. პირობებს ცალკე ვათანხმებთ.')],[c('Когда выплачивается вознаграждение?','When am I paid?','როდის ხდება ანაზღაურება?'),c('После каждой оплаты клиента: пилота, внедрения, разработки или месяца сопровождения.','After every client payment: a pilot, implementation, custom build or month of support.','კლიენტის ყოველი გადახდის შემდეგ: პილოტის, დანერგვის, შემუშავების ან მომსახურების თვის.')]];
 const detailHead=slug==='leadership'?c('ИИ-стратегия','an AI strategy','AI სტრატეგია'):isDetail?(ov?.h1.split(':')[0].trim()||t(ent!.name,lang)):'';
 const detailCost:[string,string]=[c('Сколько стоит '+detailHead+'?','How much does '+detailHead+' cost?','რა ღირს '+detailHead+'?'),data.answer?t(data.answer.cost,lang):costAnswer];
 // Each list and company page has its own questions (lib/ge-faq.ts), so FAQ blocks do not repeat between pages.
 const g=geFaq(c),[,costFaq,,trainingFaq,systemsFaq,mistakeFaq,langFaq]=genFaq;
 const pageFaq:Record<string,[string,string][]>={home:[aboutFaq,costFaq,agentFaq,langFaq],solutions:[g.excluded,g.support,g.pilotPrice],training:[trainingFaq,g.trainingHow,g.trainingLang],cases:[g.casesReal,g.measure],industries:[g.notListed,systemsFaq],departments:deptFaq.filter(([,a])=>a!==costAnswer),about:[g.who,g.onSite],security:[mistakeFaq,g.dataTraining,g.whoSees]};
 const faqItems:[string,string][]=isChatbot&&data.chatbot?data.chatbot.faq.map(([q,a])=>[t(q,lang),t(a,lang)] as [string,string]):isBlog?(post?post.faq:[]):isPartners?partnerFaq:isDetail?[...(ov?ov.faq:profile!.faq.map(([q,a])=>[t(q,lang),t(a,lang)] as [string,string])),detailCost]:pageFaq[section]||genFaq;
 const faqTitle=isPartners?c('Вопросы партнёров.','Partner questions.','პარტნიორების კითხვები.'):isDetail?c('Вопросы по делу.','Practical questions.','პრაქტიკული კითხვები.'):c('До первого разговора.','Before our first conversation.','პირველ საუბრამდე.');

 const sectionName=isChatbot?chatbotLabel(x):isBlog?blogLabel(x):section==='about'?aboutLabel(x):section==='security'?securityLabel(x):isPartners?c('Партнёрам','Partners','პარტნიორებს'):isPrivacy?c('Политика конфиденциальности','Privacy policy','კონფიდენციალურობის პოლიტიკა'):sectionLabel(c,section);
 const jsonLd=pageJsonLd({lang,faq:isPrivacy?[]:faqItems,
  crumbs:[[s.home,''],...(isHome?[]:[[sectionName,'/'+section] as [string,string]]),...(isDetail?[[t(ent!.name,lang),rest] as [string,string]]:[]),...(post?[[post.title,rest] as [string,string]]:[])],
  article:post?{title:post.title,description:post.description,date:data.postDate!,path:rest,image:data.postImage}:undefined,
  modified:post?data.postModified:isBlog?data.newest:undefined,
  service:isChatbot&&data.chatbot?{name:chatbotLabel(x),description:t(data.chatbot.description,lang),path:rest}:isDetail?{name:ov?.h1.split(':')[0].trim()||t(ent!.name,lang),description:data.answer?t(data.answer.a,lang):ov?.sub||'',path:rest}:undefined,path:rest});
 const defaultOptions=[c('Продажи','Sales','გაყიდვები'),c('Поддержка','Support','მხარდაჭერა'),c('Документы и бэк-офис','Documents & back office','დოკუმენტები და ბექ‑ოფისი'),c('Маркетинг','Marketing','მარკეტინგი'),'HR',c('Обучение команды','Team training','გუნდის სწავლება')];
 const options=[...(isDetail
  ?(ov?ov.chips:[...profile!.scenarios.map(q=>t(q.title,lang)),...profile!.extra.map(v=>t(v,lang))])
  :section==='solutions'?solutionChoices.map(v=>t(v,lang))
  :section==='training'?[7,0,1,4].map(i=>departments[i]).filter(Boolean).map(d=>t(d.name,lang))
  :isPartners?[c('Интегратор 1С / CRM','1C / CRM integrator','1C / CRM ინტეგრატორი'),c('Агентство','Agency','სააგენტო'),c('Бухгалтерия или юристы','Accounting or legal','ბუღალტერია ან იურისტები'),c('Консультант','Consultant','კონსულტანტი')]
  :section==='departments'?[c('Продажи','Sales','გაყიდვები'),c('Поддержка','Support','მხარდაჭერა'),c('Бэк-офис','Back office','ბექ‑ოფისი'),'HR',c('Маркетинг','Marketing','მარკეტინგი'),c('Финансы','Finance','ფინანსები'),c('Закупки','Procurement','შესყიდვები')]
  :defaultOptions),s.other];

 // The footer lists every department and industry, so each detail page is linked from every page (header menus open on demand).
 const footerCols=[
  {title:s.footerExplore,links:[{href:link('solutions'),label:sectionLabel(c,'solutions'),contact:false},{href:link('chatbot'),label:chatbotLabel(x),contact:false},...['training','cases'].map(k=>({href:link(k),label:sectionLabel(c,k),contact:false})),{href:link('partners'),label:c('Партнёрам','Partners','პარტნიორებს'),contact:false},{href:link('about'),label:c('О нас','About','ჩვენ შესახებ'),contact:false},{href:link('blog'),label:c('Блог','Blog','ბლოგი'),contact:false},{href:link('security'),label:c('Безопасность и данные','Security and data','უსაფრთხოება და მონაცემები'),contact:false},{href:'#contact',label:s.action,contact:true}]},
  {title:sectionLabel(c,'departments'),links:departments.map(d=>({href:link('departments/'+d.slug),label:t(d.name,lang),contact:false}))},
  {title:sectionLabel(c,'industries'),links:[...industries.map(i=>({href:link('industries/'+i.slug),label:t(i.name,lang),contact:false})),{href:link('industries'),label:s.allIndustries,contact:false}]}
 ];
 const langs=([['en','EN'],['ka','KA'],['ru','RU']] as [Lang,string][]).filter(([code])=>languages.includes(code));
 // An article that has no version in a language links to that language's blog list instead.
 const langRest=(code:Lang)=>isBlog&&slug&&!data.postLangs?.includes(code)?'/blog':rest;

 return (
  <div className="site">
   <MotionRoot/>
   <CookieOffset/>
   <a href="#main" onClick={e=>{e.preventDefault();document.getElementById('main')?.focus()}} className="skip">{s.skip}</a>
   <Header lang={lang} c={c} s={s} page={isDetail?'':section} rest={rest} langRest={langRest} toContact={toContact} menu={menu} setMenu={setMenu}/>
   <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,'\\u003c')}}/>
   <main id="main" tabIndex={-1}>
    {isHome&&<><Hero x={x}/><Marquee x={x}/><Results x={x} big/><Quiz x={x}/></>}
    {isPrivacy&&<Privacy x={x}/>}
    {isPartners&&<Partners x={x}/>}
    {section==='about'&&<><About x={x}/><Process x={x}/><Team x={x}/></>}
    {section==='security'&&<Security x={x}/>}
    {isBlog&&(post?<GeArticle x={x} post={post}/>:<BlogList x={x}/>)}
    {isChatbot&&<ChatbotPage x={x}/>}
    {isList&&<InnerHero x={x} page={section}/>}
    {isDetail&&<DetailHero x={x} slug={slug!} page={section}/>}
    {section==='industries'&&!isDetail&&<IndustriesGrid x={x}/>}
    {section==='departments'&&!isDetail&&<DepartmentsGrid x={x}/>}
    {['home','solutions','training'].includes(section)&&!isDetail&&<Formats x={x} training={section==='training'}/>}
    {['home','solutions'].includes(section)&&!isDetail&&<Calculator x={x}/>}
    {section==='solutions'&&<SolutionExamples x={x}/>}
    {section==='cases'&&<><CaseExamples x={x}/><Results x={x} big={false}/></>}
    {isHome&&<Trust x={x}/>}
    {section==='solutions'&&!isDetail&&<AuditReport x={x}/>}
    {isHome&&<div className="desktop-only"><AuditReport x={x}/></div>}
    {isHome&&<Team x={x}/>}
    {isDetail&&<><Scenarios x={x} slug={slug!}/><Tested x={x} slug={slug!}/><Related x={x} slug={slug!}/>{section==='industries'&&<IndustryDepartments x={x} slug={slug!}/>}<PilotSteps x={x} slug={slug!}/><DetailAnswer x={x} slug={slug!}/><RelatedArticles x={x} extra={chatbotTopics.includes(slug!)?['chatbot',chatbotLabel(x)]:undefined}/></>}
    {(section==='training'||section==='departments'&&!isDetail)&&<RelatedArticles x={x}/>}
    {!isPrivacy&&<>{faqItems.length>0&&<Faq x={x} items={faqItems} title={faqTitle} sub={isPartners?c('Про вознаграждение, выплаты и формат работы. Остальное обсудим на созвоне.','On rewards, payouts and how we work together. Everything else we cover on a call.','ანაზღაურებაზე, გადახდებსა და თანამშრომლობის ფორმატზე. დანარჩენს ზარზე განვიხილავთ.'):undefined}/>}
    <Contact x={x} options={options} context={context} setContext={setContext}/></>}
   </main>

   <footer className="footer">
    <div className="wrap footer-in">
     <div className="footer-grid">
      <div className="footer-brand">
       <a href={root} className="brand brand-dark"><Wordmark dark/></a>
       <p className="footer-tag">{s.footerTag}</p>
       <p className="footer-about">{s.footerAbout}</p>
       <div className="footer-contacts"><a href={'tel:'+contacts.phone} className="footer-phone"><Icon name="phone" size={16}/>{contacts.phoneLabel}</a><a href={contacts.whatsapp} target="_blank" rel="noopener" className="footer-phone"><Icon name="whatsapp" size={16}/>WhatsApp</a><a href={'mailto:'+contacts.email} className="footer-phone"><Icon name="mail" size={16}/>{contacts.email}</a></div>
       <a href="#contact" onClick={toContact} className="btn btn-white">{s.action}<Icon name="arrow-right" size={16}/></a>
      </div>
      {footerCols.map((col,i)=><div key={col.title} className={i===2?'footer-col-wide':undefined}>
       <h2 className="footer-h">{col.title}</h2>
       {col.links.map(l=><a key={l.href} href={l.href} onClick={l.contact?toContact:undefined} className="footer-link">{l.label}</a>)}
      </div>)}
     </div>
     <div className="footer-bottom">
      <span>© 2026 Praxen AI · {s.location} · <a href={link('privacy')} className="footer-privacy">{c('Конфиденциальность','Privacy','კონფიდენციალურობა')}</a></span><span>{s.footerServices}</span>
      {langs.length>1&&<div className="footer-langs">{langs.map(([code,lb])=><a key={code} href={base+langPath(code)+langRest(code)||'/'} lang={code} hrefLang={code} className={code===lang?'is-current':''}><Flag code={code}/>{lb}</a>)}</div>}
     </div>
    </div>
   </footer>

   <div className={'sticky-cta'+(sticky?' is-shown':'')}>
    <a href="#contact" onClick={toContact} className="btn btn-primary">{c('Бесплатный аудит','Free audit','უფასო აუდიტი')}</a>
    <a href={contacts.whatsapp+'?text='+encodeURIComponent(s.heroWhatsAppText)} target="_blank" rel="noopener" aria-label="WhatsApp" className="sticky-icon sticky-wa"><Icon name="whatsapp" size={20}/></a>
    <a href={'tel:'+contacts.phone} aria-label={contacts.phoneLabel} className="sticky-icon"><Icon name="phone" size={19}/></a>
    {contacts.telegram?<a href={contacts.telegram} target="_blank" rel="noopener" aria-label={s.telegram} className="sticky-icon"><Icon name="telegram" size={19}/></a>:<a href={'mailto:'+contacts.email} aria-label={contacts.email} className="sticky-icon"><Icon name="mail" size={19}/></a>}
   </div>
   <a href={contacts.whatsapp+'?text='+encodeURIComponent(s.heroWhatsAppText)} target="_blank" rel="noopener" aria-label={c('Написать в WhatsApp','Message on WhatsApp','მოგვწერეთ WhatsApp-ში')} className={'wa-float'+(sticky?' is-shown':'')}><Icon name="whatsapp" size={26}/><span>{c('Написать в WhatsApp','Message on WhatsApp','მოგვწერეთ WhatsApp-ში')}</span></a>
   {!isPrivacy&&<LeadPopup x={x} menu={menu}/>}
   <BookingEmbed/>
  </div>
 );
}
