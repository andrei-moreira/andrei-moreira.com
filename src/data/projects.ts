// Projetos exibidos em /projects/ e (os 3 primeiros com destaque: true) na home.
// status: "em uso" | "em andamento" | "em breve"
// url: deixe vazio enquanto o repositório/página não for público.
// REVISAR: descrições escritas a partir dos index.md do cofre (2026-09-27).

export type Project = {
	title: string;
	description: string;
	tags: string[];
	status: "em uso" | "em andamento" | "em breve";
	area: "petroleo" | "mostarda" | "vinho" | "azul" | "musgo" | "violeta" | "telha" | "ciano";
	url?: string;
	destaque?: boolean;
};

export const PROJECTS: Project[] = [
	{
		title: "Pipeline de dados do DATASUS",
		description:
			"Coleta e atualização automática das bases públicas do SUS (produção ambulatorial, internações, cadastros), com checagem de novas versões e armazenamento organizado para análise.",
		tags: ["R", "Python", "ETL", "Saúde pública"],
		status: "em uso",
		area: "petroleo",
		destaque: true,
	},
	{
		title: "SUS Data Analytics",
		description:
			"Plataforma de análise sobre dados públicos de saúde do Brasil: indicadores, recortes por região e painéis construídos em cima do pipeline do DATASUS.",
		tags: ["Analytics", "Dashboards", "Saúde pública"],
		status: "em andamento",
		area: "ciano",
		destaque: true,
	},
	{
		title: "Analytics esportivo — basquete, vôlei e futebol",
		description:
			"Descoberta, coleta e validação de dados de ligas brasileiras (como o NBB, no basquete) para painéis de desempenho de times e atletas.",
		tags: ["Web scraping", "Validação de dados", "Dashboards"],
		status: "em andamento",
		area: "telha",
		destaque: true,
	},
	{
		title: "B3 Equity Analytics",
		description: "Base de dados e análises de ações da bolsa brasileira, começando pelo mapeamento de fontes públicas confiáveis.",
		tags: ["Mercado financeiro", "Python"],
		status: "em andamento",
		area: "azul",
	},
	{
		title: "Plataforma de estudos",
		description:
			"App pessoal de estudo de idiomas e livros baseado em repetição e vocabulário frequente, com transcrições e episódios gerados a partir de vídeos.",
		tags: ["IA", "Aprendizado", "App pessoal"],
		status: "em uso",
		area: "violeta",
	},
	{
		title: "Apps do dia a dia",
		description:
			"Pequenos apps pessoais para celular: calculadora de combustível (álcool × gasolina pelo custo por km), acompanhamento de treino e leitura + audiobook sincronizados.",
		tags: ["Mobile-first", "Apps pessoais"],
		status: "em uso",
		area: "musgo",
	},
];
