
import { useParams } from 'react-router-dom';
import { characters } from './data';

const CharacterDetails = () => {
  const { id } = useParams();
  const character = characters.find((c) => c.id === parseInt(id));

  if (!character) {
    return <h2>דמות לא נמצאה</h2>;
  }

  const textColor = character.side === 'Dark' ? 'red' : 'blue';

  return (
    <div style={{ color: textColor }}>
      <h1>{character.name}</h1>
      <p>תפקיד: {character.role}</p>
      <p>צד: {character.side}</p>
    </div>
  );
};

export default CharacterDetails;