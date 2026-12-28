// src/components/NavigationProgress.jsx
import { useNavigation } from 'react-router-dom';
import './NavigationProgress.css';

// Barra superior mientras los loaders de la próxima pantalla cargan sus datos.
export const NavigationProgress = () => {
  const { state } = useNavigation();
  if (state === 'idle') return null;

  return <div className="ui-navigation-progress" role="progressbar" aria-label="Cargando" />;
};
