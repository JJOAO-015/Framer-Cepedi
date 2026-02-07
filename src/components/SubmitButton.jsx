import { motion } from 'react';

const SubmitButton = ({ onClick }) => {
  return (
    <motion.button
      className="btn-submit"
      // whileHover: Aumenta levemente a escala (1.1) ao passar o mouse
      whileHover={{ scale: 1.1 }}
      // whileTap: Diminui a escala (0.9) ao clicar/pressionar
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
    >
      Enviar (Ativar Toast)
    </motion.button>
  );
};

export default SubmitButton;