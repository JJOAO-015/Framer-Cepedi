import { motion } from 'react-motion';

// Variants definidas externamente para organizar o código
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      // staggerChildren: Cria o efeito cascata (0.2s de atraso entre cada filho)
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 }
};

const TaskList = () => {
  const items = ['Tarefa A', 'Tarefa B', 'Tarefa C', 'Tarefa D', 'Tarefa E'];

  return (
    <motion.ul
      className="task-list"
      variants={containerVariants} // Aplica variantes do pai
      initial="hidden"
      animate="visible"
    >
      {items.map((item, index) => (
        <motion.li
          key={index}
          className="task-item"
          variants={itemVariants} // O filho herda e executa a animação automaticamente
        >
          {item}
        </motion.li>
      ))}
    </motion.ul>
  );
};

export default TaskList;