// Amor em Crochê — configurações da loja
// Troque apenas o que estiver marcado como "preencher depois".
window.LOJA = {
  nome: "Amor em Crochê",
  instagram: "@amoremcroche_slz",
  lema: "Feito com a mão e com o coração",
  whatsapp: "5598985465989", // (98) 98546-5989
  // Preencher depois, com a Chayanne confirmando:
  pixChave: "",              // chave Pix (ainda não informada)
  infinitepayLink: "",       // link de pagamento / Checkout Integrado (ainda não ativado)
  supabaseUrl: "https://airsayahujscvvvjydxp.supabase.co",           // preencher após criar o projeto no Supabase
  supabaseAnonKey: "sb_publishable_nFmck69LsvwwiE8YTaEt5w_pjUnj9al",       // chave pública "anon" — nunca a service_role
  horariosRetirada: {
    // 0=domingo ... 6=sábado
    0: ["08:00","09:00","10:00","11:00","12:00"],
    1: ["08:00","09:00","10:00","11:00","13:30","14:30","15:30","16:30","17:30"],
    2: ["08:00","09:00","10:00","11:00","13:30","14:30","15:30","16:30","17:30"],
    3: ["08:00","09:00","10:00","11:00","13:30","14:30","15:30","16:30","17:30"],
    4: ["08:00","09:00","10:00","11:00","13:30","14:30","15:30","16:30","17:30"],
    5: ["08:00","09:00","10:00","11:00","13:30","14:30","15:30","16:30","17:30"],
    6: ["08:00","09:00","10:00","11:00","12:00"]
  }
};

// Peças de EXEMPLO para testar o painel (preços que a Chayanne já passou).
// Confirmar a seção de cada uma antes de publicar.
window.PECAS_EXEMPLO = [
  {
    id: "top-olho-grego",
    nome: "Top Olho Grego",
    secao: "sob-encomenda",
    descricao: "Crochê 100% algodão, regulável.",
    foto: "",
    tamanhos: { P: 119.99, M: 139.99, G: 169.99 }
  },
  {
    id: "vestido-dourado",
    nome: "Vestido Dourado",
    secao: "sob-encomenda",
    descricao: "Feito sob medida, com elástico nas costas.",
    foto: "",
    tamanhos: { PP: 265.00, P: 295.00, M: 350.00, G: 395.00 }
  }
];
