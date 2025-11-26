import React, { useEffect, useState } from 'react';

interface Tool {
  id: number;
  name: string;
  image: string;
  available: boolean;
}

const ToolList: React.FC = () => {
  const [tools, setTools] = useState<Tool[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTools = async () => {
      try {
        const response = await fetch('https://api.example.com/tools');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setTools(data);
      } catch (error) {
        if (error instanceof Error) setError(error.message);
else setError(String(error));
      } finally {
        setLoading(false);
      }
    };

    fetchTools();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="tool-list">
      {tools.map(tool => (
        <div key={tool.id} className="tool-card">
          <img src={tool.image} alt={tool.name} />
          <h3>{tool.name}</h3>
          <p>{tool.available ? 'Available' : 'Not Available'}</p>
        </div>
      ))}
    </div>
  );
};

export default ToolList;