import './BasketTiers.css'

const tiers = [
  {
    name: 'Premium',
    image: 'images/hero-cesta.PNG',
    lead: 'Para presentes marcantes, datas especiais e experiências mais completas.',
    items: ['Café especial', 'Flores naturais', 'Doces finos', 'Acabamento sofisticado'],
  },
  {
    name: 'Padrão',
    image: 'images/cesta.PNG',
    lead: 'Uma composição equilibrada, bonita e afetiva para surpreender com elegância.',
    items: ['Itens selecionados', 'Frutas frescas', 'Mensagem personalizada', 'Embalagem delicada'],
  },
  {
    name: 'Simples',
    image: '',
    lead: 'Um gesto leve e cuidadoso para transformar a manhã de alguém querido.',
    items: ['Café da manhã essencial', 'Doce artesanal', 'Cartão de carinho', 'Visual aconchegante'],
  },
];

export default function BasketTiers({ whatsApp }) {
  return (
    <>
      {tiers.map((tier, index) => (
        <section
          className={`tier-section tier-section-${index + 1}`}
          key={tier.name}
          aria-labelledby={`tier-${index + 1}-title`}
          initial="hidden"
        >
          <div className="tier-panel">
            <div className="tier-image" aria-hidden={!tier.image}>
              {tier.image ? (
                <img src={tier.image} alt={`Cesta ${tier.name}`} />
              ) : (
                <div className="tier-placeholder">
                  <span>Imagem em breve</span>
                </div>
              )}
            </div>

            <div className="tier-copy">
              <span className="tier-label">Classificação {index + 1} de 3</span>
              <h2 id={`tier-${index + 1}-title`}>Cesta {tier.name}</h2>
              <p>{tier.lead}</p>
              <ul>
                {tier.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a href={whatsApp} aria-label={`Pedir orçamento da cesta ${tier.name}`}>
                Pedir orçamento
              </a>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
