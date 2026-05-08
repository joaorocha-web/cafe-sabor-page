import { motion, useScroll, useTransform } from 'framer-motion';
import BasketTiers from './BasketTiers'
import './ScrollSections.css';

const reveal = {
  hidden: { opacity: 0, y: 38 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14 },
  },
};

const occasions = [
  'Aniversários',
  'Pedido de desculpas',
  'Datas românticas',
  'Boas-vindas',
];

const steps = [
  {
    number: '01',
    title: 'Escolha a composição',
    text: 'Cestas delicadas, café artesanal, frutas, flores e doces selecionados para criar uma entrega com presença.',
  },
  {
    number: '02',
    title: 'Personalize o carinho',
    text: 'Inclua mensagem, detalhes favoritos e um acabamento pensado para a pessoa que vai receber.',
  },
  {
    number: '03',
    title: 'Receba com encanto',
    text: 'A cesta chega pronta para surpreender, com visual elegante e tudo organizado para o momento ficar leve.',
  },
];

export default function ScrollSections({ whatsApp }) {
  const { scrollYProgress } = useScroll();
  const imageY = useTransform(scrollYProgress, [0.16, 0.58], ['-24px', '54px']);
  const accentY = useTransform(scrollYProgress, [0.2, 0.78], ['46px', '-64px']);

  return (
    <div className="scroll-sections">
      <section className="story-section">
        <motion.div
          className="section-kicker"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
        >
          Presente com memória
        </motion.div>

        <div className="story-grid">
          <motion.div
            className="story-copy"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
          >
            <motion.h2 variants={reveal}>
              Uma manhã bonita com gosto de cuidado.
            </motion.h2>
            <motion.p variants={reveal}>
              A Café Sabor cria cestas gourmet para transformar pequenos gestos
              em experiências elegantes: sabores afetivos, flores suaves e
              detalhes escolhidos com calma.
            </motion.p>
            <motion.div className="occasion-list" variants={stagger}>
              {occasions.map((occasion) => (
                <motion.span key={occasion} variants={reveal}>
                  {occasion}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div className="story-visual" style={{ y: imageY }}>
            <img src="images/cesta.PNG" alt="Cesta de café da manhã com itens gourmet" />
          </motion.div>
        </div>
      </section>

      <section className="details-section">
        <motion.div
          className="details-heading"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
        >
          <span>Detalhes gourmet</span>
          <h2>Delicado no visual, generoso na experiência.</h2>
        </motion.div>

        <motion.div
          className="details-panel"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.28 }}
        >
          {['Café especial', 'Doces finos', 'Frutas frescas', 'Flores naturais'].map((item) => (
            <motion.article className="detail-card" key={item} variants={reveal}>
              <span />
              <h3>{item}</h3>
              <p>Selecionado para compor uma cesta harmoniosa, bonita e pronta para emocionar.</p>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <BasketTiers whatsApp={whatsApp} />

      <section className="process-section">
        <motion.div className="floating-accent" style={{ y: accentY }} />
        <motion.div
          className="process-intro"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
        >
          <span>Como funciona</span>
          <h2>Do pedido à entrega, tudo pensado para ser simples.</h2>
        </motion.div>

        <motion.div
          className="steps"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {steps.map((step) => (
            <motion.article className="step-card" key={step.number} variants={reveal}>
              <strong>{step.number}</strong>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <motion.section
        className="final-cta"
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <span>Surpreenda hoje</span>
          <h2>Monte uma cesta com a delicadeza que o momento merece.</h2>
        </div>
        <a href={whatsApp}>Fazer encomenda</a>
      </motion.section>
    </div>
  );
}
