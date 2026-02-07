
import { motion } from 'react-motion';

const WelcomeCard = () => {
  return (
    <motion.div
      className="welcome-card"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2 }}
    >
      <h1>Bem-vindo ao Sistema</h1>
      <p>Este card animado segue o ciclo de vida do Framer Motion.</p>
    </motion.div>
  );
};

export default WelcomeCard;