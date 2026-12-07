import React, { createContext, useContext, useEffect, useState } from 'react';
import overwatch from '../Images/Overwatch.jpg';
import rocketLeague from '../Images/RocketLeagueCover.jpg';
import forza from '../Images/ForzaCover.jpg';
import onePunch from '../Images/OnePunchCover.jpg';

const featuredGames = [
  { id: 'overwatch-2', title: 'Overwatch 2', genre: 'Shooter', platform: 'PC, PlayStation, Xbox, Nintendo Switch', thumbnail: overwatch, short_description: 'Team up and jump into a world of heroes in this team-based action game.', publisher: 'Blizzard Entertainment', developer: 'Blizzard Entertainment' },
  { id: 'rocket-league', title: 'Rocket League', genre: 'Sports', platform: 'PC, PlayStation, Xbox, Nintendo Switch', thumbnail: rocketLeague, short_description: 'High-octane soccer meets rocket-powered cars in the ultimate arena.', publisher: 'Psyonix', developer: 'Psyonix' },
  { id: 'forza-motorsport', title: 'Forza Motorsport', genre: 'Racing', platform: 'PC, Xbox', thumbnail: forza, short_description: 'Get behind the wheel and experience the thrill of the track.', publisher: 'Xbox Game Studios', developer: 'Turn 10 Studios' },
  { id: 'one-punch-man', title: 'One Punch Man: A Hero Nobody Knows', genre: 'Fighting', platform: 'PC, PlayStation, Xbox', thumbnail: onePunch, short_description: 'Enter the world of heroes and villains in this action-packed fighting game.', publisher: 'Bandai Namco Entertainment', developer: 'Spike Chunsoft' },
];

const GameContext = createContext();
const offline = process.env.REACT_APP_OFFLINE === 'true';

export function GameProvider({ children }) {
  const [games, setGames] = useState(featuredGames);
  const [status, setStatus] = useState(offline ? 'offline' : 'loading');

  useEffect(() => {
    if (offline) return;
    const controller = new AbortController();
    fetch('https://www.freetogame.com/api/games', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error(`Game catalog request failed: ${response.status}`);
        return response.json();
      })
      .then(data => {
        if (!Array.isArray(data)) throw new Error('Game catalog returned an invalid response');
        const featuredTitles = new Set(featuredGames.map(game => game.title.toLowerCase()));
        setGames([
          ...featuredGames,
          ...data.filter(game => game.id && game.title && !featuredTitles.has(game.title.toLowerCase()))
            .map(game => ({ ...game, id: `api-${game.id}` })),
        ]);
        setStatus('ready');
      })
      .catch(error => {
        if (error.name === 'AbortError') return;
        console.error('Unable to load the game catalog:', error);
        setStatus('error');
      });
    return () => controller.abort();
  }, []);

  return <GameContext.Provider value={{ games, status }}>{children}</GameContext.Provider>;
}

export const useGameContext = () => useContext(GameContext);
