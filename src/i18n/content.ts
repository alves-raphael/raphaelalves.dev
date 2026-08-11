export type Lang = 'pt' | 'en';

interface NavLink {
	id: string;
	label: string;
}

interface StatItem {
	label: string;
	value: string;
}

interface StackGroup {
	label: string;
	items: string[];
}

interface ReleaseEntry {
	type: 'added' | 'changed' | 'fixed';
	text: string;
}

interface Release {
	version: string;
	company: string;
	role: string;
	period: string;
	location: string;
	tags: string[];
	entries: ReleaseEntry[];
}

interface EducationItem {
	school: string;
	degree: string;
	period: string;
}

interface ContactLink {
	label: string;
	href: string;
}

interface SiteContent {
	meta: { title: string; description: string };
	nav: { links: NavLink[]; location: string; switchLabel: string; switchHref: string };
	hero: {
		eyebrow: string;
		role: string;
		pitch: string;
		talk: string;
		downloadCv: string;
	};
	about: {
		eyebrow: string;
		title: string;
		paragraphs: string[];
		stats: StatItem[];
	};
	stack: {
		eyebrow: string;
		title: string;
		groups: StackGroup[];
	};
	experience: {
		eyebrow: string;
		title: string;
		legend: { added: string; changed: string; fixed: string };
		releases: Release[];
	};
	credentials: {
		eyebrow: string;
		title: string;
		educationLabel: string;
		certificationsLabel: string;
		education: EducationItem[];
		certifications: string[];
	};
	contact: {
		eyebrow: string;
		title: string;
		pitch: string;
		links: ContactLink[];
		downloadCv: string;
	};
	footer: { built: string };
}

export const content: Record<Lang, SiteContent> = {
	pt: {
		meta: {
			title: 'Raphael Alves — Engenheiro Fullstack Sênior',
			description:
				'Desenvolvedor fullstack com 8+ anos de experiência em Node.js, React, TypeScript e AWS. E-commerce, saúde e seguros de risco.',
		},
		nav: {
			links: [
				{ id: 'sobre', label: 'sobre' },
				{ id: 'stack', label: 'stack' },
				{ id: 'experiencia', label: 'experiência' },
				{ id: 'contato', label: 'contato' },
			],
			location: 'São Paulo, BR',
			switchLabel: 'EN',
			switchHref: '/',
		},
		hero: {
			eyebrow: 'GET /raphael-alves',
			role: 'Engenheiro Fullstack Sênior — Node.js, React, TypeScript & AWS',
			pitch:
				'Construo software full-stack há mais de {years} anos — de sistemas multi-tenant para escalas médicas a plataformas de e-commerce white-label usadas por bancos e varejistas. Hoje na CI&T, arquitetando sistemas na nuvem para o agronegócio.',
			talk: 'Falar comigo',
			downloadCv: 'Baixar CV',
		},
		about: {
			eyebrow: 'GET /sobre',
			title: 'Quem escreve o código',
			paragraphs: [
				'Desenvolvedor fullstack com mais de {years} anos de experiência em backend (Node.js, Laravel, WordPress) e frontend (React), sempre com AWS como provedor de nuvem. Já passei por e-commerce, saúde e seguros de risco — resolvendo, no fundo, sempre o mesmo tipo de problema: sistemas que precisam escalar sem perder confiabilidade.',
				'Tenho histórico com sistemas multi-tenant, plugins customizados e plataformas de e-commerce white-label. Prezo por código limpo e boas práticas, e gosto especialmente de liderar iniciativas de migração e modernização de serviços legados.',
			],
			stats: [
				{ label: 'Experiência', value: '{years}+ anos' },
				{ label: 'Setores', value: 'E-commerce · Saúde · Seguros · Agro' },
				{ label: 'Stack principal', value: 'Node.js · React · TypeScript · AWS' },
				{ label: 'Idiomas', value: 'Português (nativo) · Inglês (C1)' },
			],
		},
		stack: {
			eyebrow: 'GET /stack',
			title: 'Com o que eu trabalho',
			groups: [
				{ label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
				{ label: 'Backend', items: ['Node.js', 'PHP', 'Laravel', 'WordPress', 'GraphQL'] },
				{
					label: 'Cloud & infra',
					items: ['AWS ECS', 'AWS Lambda', 'AWS CDK', 'AWS RDS', 'Docker', 'SQS', 'Redis'],
				},
				{ label: 'Dados', items: ['SQL', 'REST', 'Arquitetura de microsserviços'] },
			],
		},
		experience: {
			eyebrow: 'CHANGELOG',
			title: 'Histórico de versões',
			legend: { added: '+ adicionado', changed: '^ evoluído', fixed: '~ ajustado' },
			releases: [
				{
					version: 'v6.0.0',
					company: 'CI&T',
					role: 'Software Engineer',
					period: 'set 2025 — atual',
					location: 'São Paulo, BR',
					tags: ['TypeScript', 'React', 'Node.js', 'C#', 'AWS CDK'],
					entries: [
						{
							type: 'added',
							text: 'Plataforma agronômica para recomendação de sementes e otimização de vendas.',
						},
						{
							type: 'changed',
							text: 'Liderança de migrações para modernizar serviços legados — mais escalabilidade e confiabilidade de deploy.',
						},
						{
							type: 'added',
							text: 'Aplicações containerizadas em AWS ECS e workflows serverless com Lambda e AWS CDK.',
						},
					],
				},
				{
					version: 'v5.0.0',
					company: 'Escala',
					role: 'Fullstack Senior Engineer',
					period: 'fev 2024 — set 2025',
					location: 'São Paulo, BR',
					tags: ['Node.js', 'TypeScript', 'React', 'PHP', 'Laravel', 'AWS', 'Docker'],
					entries: [
						{
							type: 'added',
							text: 'Sistema multi-tenant de gestão de escalas médicas — turnos, relatórios de pagamento e cobertura hospitalar.',
						},
						{
							type: 'added',
							text: 'Liderança da 3ª versão da API de integração com parceiros, com mais controle granular e aderência a REST — ~15% mais integrações vendidas.',
						},
						{
							type: 'changed',
							text: 'Workflows assíncronos com filas SQS para escalabilidade em arquitetura orientada a eventos.',
						},
					],
				},
				{
					version: 'v4.0.0',
					company: 'Grupo Casas Bahia',
					role: 'Fullstack React Node.js Developer',
					period: 'jul 2021 — dez 2023',
					location: 'São Paulo, BR',
					tags: ['Node.js', 'TypeScript', 'React', 'Next.js', 'Tailwind', 'GraphQL', 'Redis', 'Docker'],
					entries: [
						{
							type: 'added',
							text: 'Plataforma de e-commerce white-label integrada via API por clientes externos — ex.: um banco vendendo produtos dentro do próprio app.',
						},
						{
							type: 'added',
							text: 'Suporte a resgate de pontos e milhas de cartão de crédito como forma de desconto.',
						},
						{
							type: 'changed',
							text: 'Storefronts totalmente customizáveis por cliente, em arquitetura de microsserviços.',
						},
					],
				},
				{
					version: 'v3.0.0',
					company: 'i9XP eCommerce',
					role: 'Backend Engineer Developer',
					period: 'jul 2020 — jul 2021',
					location: 'São Paulo, BR',
					tags: ['Backend', 'Clean Architecture', 'Testes automatizados'],
					entries: [
						{
							type: 'added',
							text: 'Marketplace de e-commerce para grandes varejistas brasileiros — catálogo, pagamentos e gestão de pedidos.',
						},
						{
							type: 'changed',
							text: 'Arquitetura limpa, code review rigoroso e testes automatizados — menos bugs, mais manutenibilidade.',
						},
						{
							type: 'fixed',
							text: 'Otimização de performance para melhor experiência de lojistas e clientes.',
						},
					],
				},
				{
					version: 'v2.0.0',
					company: 'Visie',
					role: 'Back End Engineer Developer',
					period: 'nov 2018 — jun 2020',
					location: 'São Paulo, BR',
					tags: ['PHP', 'HTML', 'SASS', 'JavaScript', 'jQuery'],
					entries: [
						{
							type: 'added',
							text: 'Sistema de referência para o call center de uma grande operadora de TV por assinatura, com consulta de programação ao vivo.',
						},
						{
							type: 'added',
							text: 'Webapp customizado para atendentes e administradores do time de suporte.',
						},
					],
				},
				{
					version: 'v1.0.0',
					company: 'Buonny',
					role: 'Junior PHP Developer',
					period: 'nov 2017 — nov 2018',
					location: 'São Paulo, BR',
					tags: ['PHP', 'JavaScript', 'Selenium', 'Java'],
					entries: [
						{
							type: 'added',
							text: 'Portal de informações para seguradora de risco — rastreamento de caminhões, rotas seguras, temperatura e paradas.',
						},
						{
							type: 'added',
							text: 'Automação com Selenium e Java para tradução do sistema para espanhol, economizando tempo do time.',
						},
					],
				},
			],
		},
		credentials: {
			eyebrow: 'GET /credenciais',
			title: 'Formação & certificações',
			educationLabel: 'Formação',
			certificationsLabel: 'Certificações',
			education: [
				{
					school: 'FATEC Zona Leste',
					degree: 'Análise e Desenvolvimento de Sistemas',
					period: '2017 — 2020',
				},
				{
					school: 'ETEC Prof. Aprígio Gonzaga',
					degree: 'Técnico em Informática',
					period: '2014 — 2015',
				},
			],
			certifications: [
				'EF SET English Certificate — 64/100 (C1 Advanced)',
				'Amazon ECS: AWS Database with RDS',
			],
		},
		contact: {
			eyebrow: 'POST /contato',
			title: 'Vamos conversar?',
			pitch:
				'Aberto a conversar sobre oportunidades, colaborações ou só trocar uma ideia sobre arquitetura de sistemas. Resposta mais rápida por e-mail.',
			links: [
				{ label: 'alves.raphael100@gmail.com', href: 'mailto:alves.raphael100@gmail.com' },
				{
					label: 'linkedin.com/in/raphael-alves-dev',
					href: 'https://www.linkedin.com/in/raphael-alves-dev',
				},
				{ label: 'github.com/alves-raphael', href: 'https://github.com/alves-raphael' },
			],
			downloadCv: 'Baixar CV',
		},
		footer: { built: 'Construído com Astro.' },
	},
	en: {
		meta: {
			title: 'Raphael Alves — Senior Fullstack Engineer',
			description:
				'Fullstack developer with 8+ years of experience in Node.js, React, TypeScript and AWS. E-commerce, healthcare, and risk insurance.',
		},
		nav: {
			links: [
				{ id: 'sobre', label: 'about' },
				{ id: 'stack', label: 'stack' },
				{ id: 'experiencia', label: 'experience' },
				{ id: 'contato', label: 'contact' },
			],
			location: 'São Paulo, Brazil',
			switchLabel: 'PT',
			switchHref: '/pt/',
		},
		hero: {
			eyebrow: 'GET /raphael-alves',
			role: 'Senior Fullstack Engineer — Node.js, React, TypeScript & AWS',
			pitch:
				"I've been building full-stack software for {years}+ years — from multi-tenant systems for medical shift scheduling to white-label e-commerce platforms used by banks and retailers. Currently at CI&T, architecting cloud systems for agribusiness.",
			talk: 'Get in touch',
			downloadCv: 'Download CV',
		},
		about: {
			eyebrow: 'GET /about',
			title: 'Who writes the code',
			paragraphs: [
				"Fullstack developer with {years}+ years of experience in backend (Node.js, Laravel, WordPress) and frontend (React), always with AWS as cloud provider. I've worked across e-commerce, healthcare, and risk insurance — solving, at heart, the same kind of problem: systems that need to scale without losing reliability.",
				'I have a track record with multi-tenant systems, custom plugins, and white-label e-commerce platforms. I care about clean code and best practices, and I especially enjoy leading migration and legacy modernization initiatives.',
			],
			stats: [
				{ label: 'Experience', value: '{years}+ years' },
				{ label: 'Industries', value: 'E-commerce · Healthcare · Insurance · Agriculture' },
				{ label: 'Core stack', value: 'Node.js · React · TypeScript · AWS' },
				{ label: 'Languages', value: 'Portuguese (native) · English (C1)' },
			],
		},
		stack: {
			eyebrow: 'GET /stack',
			title: 'What I work with',
			groups: [
				{ label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
				{ label: 'Backend', items: ['Node.js', 'PHP', 'Laravel', 'WordPress', 'GraphQL'] },
				{
					label: 'Cloud & infra',
					items: ['AWS ECS', 'AWS Lambda', 'AWS CDK', 'AWS RDS', 'Docker', 'SQS', 'Redis'],
				},
				{ label: 'Data', items: ['SQL', 'REST', 'Microservices architecture'] },
			],
		},
		experience: {
			eyebrow: 'CHANGELOG',
			title: 'Version history',
			legend: { added: '+ added', changed: '^ improved', fixed: '~ fixed' },
			releases: [
				{
					version: 'v6.0.0',
					company: 'CI&T',
					role: 'Software Engineer',
					period: 'Sep 2025 — present',
					location: 'São Paulo, Brazil',
					tags: ['TypeScript', 'React', 'Node.js', 'C#', 'AWS CDK'],
					entries: [
						{
							type: 'added',
							text: 'Agronomic platform for seed recommendation and sales optimization, built with C#, TypeScript, React, Node.js, and AWS.',
						},
						{
							type: 'changed',
							text: 'Led migration initiatives to modernize legacy services, improving scalability, maintainability, and deployment reliability.',
						},
						{
							type: 'added',
							text: 'Containerized applications on AWS ECS and serverless workflows with Lambda and AWS CDK.',
						},
					],
				},
				{
					version: 'v5.0.0',
					company: 'Escala',
					role: 'Fullstack Senior Engineer',
					period: 'Feb 2024 — Sep 2025',
					location: 'São Paulo, Brazil',
					tags: ['Node.js', 'TypeScript', 'React', 'PHP', 'Laravel', 'AWS', 'Docker'],
					entries: [
						{
							type: 'added',
							text: 'Multi-tenant workforce management system for medical shift scheduling — shifts, payment reports, and coverage monitoring for hospitals.',
						},
						{
							type: 'added',
							text: 'Led development of the 3rd version of the partner integration API, with more granular control and proper REST adherence — ~15% more integrations sold.',
						},
						{
							type: 'changed',
							text: 'Asynchronous workflows with SQS queues for scalability in an event-driven architecture.',
						},
					],
				},
				{
					version: 'v4.0.0',
					company: 'Grupo Casas Bahia',
					role: 'Fullstack React Node.js Developer',
					period: 'Jul 2021 — Dec 2023',
					location: 'São Paulo, Brazil',
					tags: ['Node.js', 'TypeScript', 'React', 'Next.js', 'Tailwind', 'GraphQL', 'Redis', 'Docker'],
					entries: [
						{
							type: 'added',
							text: 'White-label e-commerce platform integrated via API by external clients — e.g., a bank selling products inside its own app.',
						},
						{
							type: 'added',
							text: 'Support for credit card points and miles redemption as a discount method.',
						},
						{
							type: 'changed',
							text: 'Fully customizable storefronts per client, within a microservices architecture.',
						},
					],
				},
				{
					version: 'v3.0.0',
					company: 'i9XP eCommerce',
					role: 'Backend Engineer Developer',
					period: 'Jul 2020 — Jul 2021',
					location: 'São Paulo, Brazil',
					tags: ['Backend', 'Clean Architecture', 'Automated testing'],
					entries: [
						{
							type: 'added',
							text: 'E-commerce marketplace for major Brazilian retailers — product catalog, payments, and order management.',
						},
						{
							type: 'changed',
							text: 'Clean architecture, rigorous code review, and automated testing — fewer bugs, better maintainability.',
						},
						{
							type: 'fixed',
							text: 'Performance optimization for a better experience for both merchants and customers.',
						},
					],
				},
				{
					version: 'v2.0.0',
					company: 'Visie',
					role: 'Back End Engineer Developer',
					period: 'Nov 2018 — Jun 2020',
					location: 'São Paulo, Brazil',
					tags: ['PHP', 'HTML', 'SASS', 'JavaScript', 'jQuery'],
					entries: [
						{
							type: 'added',
							text: 'Reference system for the call center of a major Brazilian pay-TV provider, with live broadcast schedule lookup.',
						},
						{
							type: 'added',
							text: 'Custom webapp for support agents and administrators.',
						},
					],
				},
				{
					version: 'v1.0.0',
					company: 'Buonny',
					role: 'Junior PHP Developer',
					period: 'Nov 2017 — Nov 2018',
					location: 'São Paulo, Brazil',
					tags: ['PHP', 'JavaScript', 'Selenium', 'Java'],
					entries: [
						{
							type: 'added',
							text: 'Information portal for a risk insurance company — truck tracking, safe routes, temperature, and stop monitoring.',
						},
						{
							type: 'added',
							text: 'Automation with Selenium and Java to translate the system into Spanish, saving the team significant time.',
						},
					],
				},
			],
		},
		credentials: {
			eyebrow: 'GET /credentials',
			title: 'Education & certifications',
			educationLabel: 'Education',
			certificationsLabel: 'Certifications',
			education: [
				{
					school: 'FATEC Zona Leste',
					degree: 'Software Development and Systems Analysis',
					period: '2017 — 2020',
				},
				{
					school: 'ETEC Prof. Aprígio Gonzaga',
					degree: 'Information Technology (Technical)',
					period: '2014 — 2015',
				},
			],
			certifications: [
				'EF SET English Certificate — 64/100 (C1 Advanced)',
				'Amazon ECS: AWS Database with RDS',
			],
		},
		contact: {
			eyebrow: 'POST /contact',
			title: "Let's talk?",
			pitch:
				"Open to discussing opportunities, collaborations, or just talking system architecture. Fastest response by email.",
			links: [
				{ label: 'alves.raphael100@gmail.com', href: 'mailto:alves.raphael100@gmail.com' },
				{
					label: 'linkedin.com/in/raphael-alves-dev',
					href: 'https://www.linkedin.com/in/raphael-alves-dev',
				},
				{ label: 'github.com/alves-raphael', href: 'https://github.com/alves-raphael' },
			],
			downloadCv: 'Download CV',
		},
		footer: { built: 'Built with Astro.' },
	},
};
