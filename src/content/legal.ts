import type { Locale } from "@/i18n/config";
import { EMAIL, PHONE_DISPLAY } from "@/content/contact";

// RASCUNHO de textos legais para revisão do Allan antes do merge. Baseado no
// que o site realmente coleta: formulário (Resend), analytics GA4/GTM + cookies,
// e logs de servidor (Vercel). Não é parecer jurídico.

export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalDoc {
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

const UPDATED_PT = "5 de junho de 2026";
const UPDATED_EN = "June 5, 2026";

const privacyPt: LegalDoc = {
  title: "Política de Privacidade",
  description:
    "Como a Hertwave coleta, usa e protege seus dados: formulário de contato, analytics, cookies e logs de servidor.",
  updated: UPDATED_PT,
  intro:
    "Esta política explica como a Hertwave trata os dados pessoais coletados neste site, em conformidade com a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).",
  sections: [
    {
      heading: "1. Controlador",
      body: [
        `O controlador dos dados é a Hertwave. Para qualquer questão sobre privacidade, fale com a gente em ${EMAIL} ou ${PHONE_DISPLAY}.`,
      ],
    },
    {
      heading: "2. Dados que coletamos",
      body: [
        "Formulário de contato: nome, e-mail e a mensagem que você envia (e, se você informar, telefone e serviço de interesse). São os dados necessários para responder ao seu contato.",
        "Logs de servidor: endereço IP, identificação do navegador (user-agent) e data/hora de acesso, gerados automaticamente pela infraestrutura de hospedagem e pelo controle de abuso (limite de requisições) do formulário.",
        "Cookies e analytics: métricas de navegação coletadas via Google Analytics 4 (GA4), carregado pelo Google Tag Manager, somente após o seu consentimento no banner de cookies.",
      ],
    },
    {
      heading: "3. Finalidades e bases legais",
      body: [
        "Responder ao seu contato e elaborar propostas: execução de procedimentos preliminares a contrato e/ou consentimento (art. 7º, V e I da LGPD).",
        "Segurança, prevenção a fraude e abuso (logs e limite de requisições): legítimo interesse (art. 7º, IX).",
        "Medir audiência e melhorar o site (analytics e cookies não essenciais): consentimento (art. 7º, I), que você pode recusar ou revogar a qualquer momento.",
      ],
    },
    {
      heading: "4. Operadores e compartilhamento",
      body: [
        "Para operar o site contamos com fornecedores que atuam como operadores, tratando dados apenas conforme nossas instruções e para as finalidades acima:",
        "Vercel: hospedagem e infraestrutura do site, incluindo a geração de logs de servidor.",
        "Resend: envio dos e-mails gerados pelo formulário de contato.",
        "Google (Analytics e Tag Manager): métricas de audiência, somente mediante consentimento.",
        "Não vendemos seus dados e não os compartilhamos para finalidades diferentes das descritas aqui.",
      ],
    },
    {
      heading: "5. Transferência internacional",
      body: [
        "Alguns operadores (Vercel, Resend e Google) podem processar dados em servidores fora do Brasil. Nesses casos, a transferência ocorre com base nas hipóteses e salvaguardas previstas na LGPD.",
      ],
    },
    {
      heading: "6. Retenção",
      body: [
        "As mensagens do formulário são mantidas pelo tempo necessário para atender ao contato e a eventuais tratativas relacionadas. Logs de servidor são retidos por período limitado, para fins de segurança. Dados de analytics seguem a configuração de retenção do GA4.",
      ],
    },
    {
      heading: "7. Cookies",
      body: [
        "Cookies essenciais garantem o funcionamento básico do site. Cookies de analytics só são ativados após o seu aceite no banner; você pode recusá-los no próprio banner sem prejuízo da navegação.",
      ],
    },
    {
      heading: "8. Seus direitos",
      body: [
        "Você pode, a qualquer momento, solicitar confirmação de tratamento, acesso, correção, anonimização ou eliminação de dados, portabilidade, informação sobre compartilhamento e a revogação do consentimento.",
        `Para exercer seus direitos, escreva para ${EMAIL}.`,
      ],
    },
    {
      heading: "9. Segurança",
      body: [
        "Adotamos medidas técnicas e organizacionais para proteger seus dados, como conexão criptografada (HTTPS), sanitização das entradas do formulário e limite de requisições contra abuso.",
      ],
    },
    {
      heading: "10. Alterações",
      body: [
        "Esta política pode ser atualizada para refletir mudanças no site ou na legislação. A data da última atualização está indicada no topo desta página.",
      ],
    },
  ],
};

const termsPt: LegalDoc = {
  title: "Termos de Uso",
  description:
    "Condições de uso do site da Hertwave: propriedade intelectual, isenções de responsabilidade e lei aplicável.",
  updated: UPDATED_PT,
  intro:
    "Ao acessar e utilizar este site, você concorda com estes Termos de Uso. Se não concordar, por favor não utilize o site.",
  sections: [
    {
      heading: "1. Objeto",
      body: [
        "Este é o site institucional da Hertwave, com finalidade informativa e de apresentação dos nossos serviços. O uso deve ser lícito e de boa-fé.",
      ],
    },
    {
      heading: "2. Propriedade intelectual",
      body: [
        "A marca Hertwave, os textos, o design, o layout e o código deste site são de titularidade da Hertwave e protegidos por lei. Nomes e marcas de terceiros eventualmente exibidos no portfólio pertencem aos seus respectivos titulares e aparecem apenas a título ilustrativo.",
        "É vedada a reprodução, distribuição ou modificação do conteúdo sem autorização prévia.",
      ],
    },
    {
      heading: "3. Formulário de contato",
      body: [
        "Ao usar o formulário, você se compromete a fornecer informações verdadeiras e a não enviar conteúdo ilícito, ofensivo ou dados sensíveis desnecessários. O tratamento dos dados segue a nossa Política de Privacidade.",
      ],
    },
    {
      heading: "4. Links e conteúdo de terceiros",
      body: [
        "O site pode conter links para páginas de terceiros. Não temos controle sobre esses sites e não nos responsabilizamos por seus conteúdos ou práticas de privacidade.",
      ],
    },
    {
      heading: "5. Isenção de garantias e limitação de responsabilidade",
      body: [
        'O site é fornecido "no estado em que se encontra". Empenhamo-nos em mantê-lo disponível e correto, mas não garantimos funcionamento ininterrupto ou livre de erros. Na máxima extensão permitida em lei, a Hertwave não responde por danos indiretos decorrentes do uso do site.',
      ],
    },
    {
      heading: "6. Alterações",
      body: [
        "Podemos atualizar estes Termos a qualquer momento. A versão vigente é sempre a publicada nesta página, com a data de atualização indicada no topo.",
      ],
    },
    {
      heading: "7. Lei aplicável e foro",
      body: [
        `Estes Termos são regidos pelas leis do Brasil. Fica eleito o foro da comarca de São Paulo/SP para dirimir eventuais controvérsias. Em caso de dúvidas, fale com a gente em ${EMAIL}.`,
      ],
    },
  ],
};

const privacyEn: LegalDoc = {
  title: "Privacy Policy",
  description:
    "How Hertwave collects, uses and protects your data: contact form, analytics, cookies and server logs.",
  updated: UPDATED_EN,
  intro:
    "This policy explains how Hertwave handles the personal data collected on this website, in line with Brazil's General Data Protection Law (LGPD, Law No. 13,709/2018).",
  sections: [
    {
      heading: "1. Controller",
      body: [
        `The data controller is Hertwave. For any privacy matter, reach us at ${EMAIL} or ${PHONE_DISPLAY}.`,
      ],
    },
    {
      heading: "2. Data we collect",
      body: [
        "Contact form: your name, email and the message you send (and, if you provide them, phone and service of interest). These are the data needed to respond to you.",
        "Server logs: IP address, browser identification (user-agent) and access timestamps, generated automatically by the hosting infrastructure and by the form's abuse control (rate limiting).",
        "Cookies and analytics: navigation metrics collected via Google Analytics 4 (GA4), loaded through Google Tag Manager, only after your consent in the cookie banner.",
      ],
    },
    {
      heading: "3. Purposes and legal bases",
      body: [
        "Responding to your contact and preparing proposals: pre-contractual steps and/or consent.",
        "Security, fraud and abuse prevention (logs and rate limiting): legitimate interest.",
        "Measuring audience and improving the site (non-essential analytics and cookies): consent, which you can refuse or withdraw at any time.",
      ],
    },
    {
      heading: "4. Processors and sharing",
      body: [
        "To run the site we rely on vendors acting as processors, handling data only under our instructions and for the purposes above:",
        "Vercel: website hosting and infrastructure, including the generation of server logs.",
        "Resend: delivery of the emails generated by the contact form.",
        "Google (Analytics and Tag Manager): audience metrics, only upon consent.",
        "We do not sell your data and do not share it for purposes other than those described here.",
      ],
    },
    {
      heading: "5. International transfer",
      body: [
        "Some processors (Vercel, Resend and Google) may process data on servers outside Brazil. In such cases, transfers rely on the grounds and safeguards provided by the LGPD.",
      ],
    },
    {
      heading: "6. Retention",
      body: [
        "Form messages are kept for as long as needed to handle your contact and related discussions. Server logs are retained for a limited period for security purposes. Analytics data follows the GA4 retention settings.",
      ],
    },
    {
      heading: "7. Cookies",
      body: [
        "Essential cookies keep the site working. Analytics cookies are only enabled after you accept them in the banner; you may refuse them in the banner without affecting your browsing.",
      ],
    },
    {
      heading: "8. Your rights",
      body: [
        "At any time you may request confirmation of processing, access, correction, anonymization or deletion of data, portability, information about sharing, and withdrawal of consent.",
        `To exercise your rights, write to ${EMAIL}.`,
      ],
    },
    {
      heading: "9. Security",
      body: [
        "We adopt technical and organizational measures to protect your data, such as encrypted connection (HTTPS), sanitization of form inputs and rate limiting against abuse.",
      ],
    },
    {
      heading: "10. Changes",
      body: [
        "This policy may be updated to reflect changes to the site or to the law. The last update date is shown at the top of this page.",
      ],
    },
  ],
};

const termsEn: LegalDoc = {
  title: "Terms of Use",
  description:
    "Terms for using the Hertwave website: intellectual property, disclaimers and applicable law.",
  updated: UPDATED_EN,
  intro:
    "By accessing and using this website, you agree to these Terms of Use. If you do not agree, please do not use the site.",
  sections: [
    {
      heading: "1. Purpose",
      body: [
        "This is Hertwave's company website, for informational purposes and to present our services. Use must be lawful and in good faith.",
      ],
    },
    {
      heading: "2. Intellectual property",
      body: [
        "The Hertwave brand, texts, design, layout and code of this site are owned by Hertwave and protected by law. Third-party names and trademarks shown in the portfolio belong to their respective owners and appear for illustrative purposes only.",
        "Reproduction, distribution or modification of the content without prior authorization is prohibited.",
      ],
    },
    {
      heading: "3. Contact form",
      body: [
        "By using the form, you agree to provide truthful information and not to submit unlawful or offensive content or unnecessary sensitive data. Data handling follows our Privacy Policy.",
      ],
    },
    {
      heading: "4. Third-party links and content",
      body: [
        "The site may contain links to third-party pages. We have no control over those sites and are not responsible for their content or privacy practices.",
      ],
    },
    {
      heading: "5. Disclaimer and limitation of liability",
      body: [
        'The site is provided "as is". We strive to keep it available and accurate, but do not guarantee uninterrupted or error-free operation. To the maximum extent permitted by law, Hertwave is not liable for indirect damages arising from the use of the site.',
      ],
    },
    {
      heading: "6. Changes",
      body: [
        "We may update these Terms at any time. The version in force is always the one published on this page, with the update date shown at the top.",
      ],
    },
    {
      heading: "7. Governing law and venue",
      body: [
        `These Terms are governed by the laws of Brazil. The courts of São Paulo/SP are elected to settle any disputes. If you have questions, reach us at ${EMAIL}.`,
      ],
    },
  ],
};

export const legal: Record<Locale, { privacy: LegalDoc; terms: LegalDoc }> = {
  pt: { privacy: privacyPt, terms: termsPt },
  en: { privacy: privacyEn, terms: termsEn },
};
