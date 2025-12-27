
import { Link } from 'react-router-dom';
import { characters } from './data';

const Characters = () => {
  return (
    <div>
      <h1>דמויות</h1>
      <ul>
        {characters.map((char) => (
          <li key={char.id}>
            <Link to={`/characters/${char.id}`}>{char.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Characters;