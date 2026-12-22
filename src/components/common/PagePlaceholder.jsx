import { motion } from 'framer-motion';
import { Button, Card } from '../ui/index.js';

/** Temporary screen until its feature component is connected in App.jsx. */
export default function PagePlaceholder({ title, description, action }) {
  return (
    <section className="container placeholder-page">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <Card as="div" variant="outline" padding="lg" className="placeholder-card">
          <h1>{title}</h1>
          <p>{description}</p>
          {action && <Button to={action.to}>{action.label}</Button>}
        </Card>
      </motion.div>
    </section>
  );
}
