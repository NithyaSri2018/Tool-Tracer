export type Tool = {
  id: string;
  name: string;
  status: 'available' | 'issued';
  issuedTo: string | null;
};

const TOOLS_KEY = 'tms_tools';

const defaultTools: Tool[] = [
  { id: '1', name: 'Adjustable Wrench', status: 'available', issuedTo: null },
  { id: '2', name: 'Impact Driver', status: 'available', issuedTo: null },
  { id: '3', name: 'Screwdriver Set', status: 'available', issuedTo: null },
];

function getStoredTools(): Tool[] {
  const tools = localStorage.getItem(TOOLS_KEY);
  if (!tools) {
    localStorage.setItem(TOOLS_KEY, JSON.stringify(defaultTools));
    return defaultTools;
  }
  return JSON.parse(tools);
}

function saveTools(tools: Tool[]) {
  localStorage.setItem(TOOLS_KEY, JSON.stringify(tools));
}

export function getTools(): Promise<Tool[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(getStoredTools());
    }, 300);
  });
}

export function issueTool(toolId: string, userEmail: string): Promise<Tool> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const tools = getStoredTools();
      const tool = tools.find(t => t.id === toolId);
      if (!tool) return reject(new Error('Tool not found'));
      if (tool.status === 'issued') return reject(new Error('Tool already issued'));
      tool.status = 'issued';
      tool.issuedTo = userEmail;
      saveTools(tools);
      resolve(tool);
    }, 300);
  });
}

export function returnTool(toolId: string): Promise<Tool> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const tools = getStoredTools();
      const tool = tools.find(t => t.id === toolId);
      if (!tool) return reject(new Error('Tool not found'));
      if (tool.status === 'available') return reject(new Error('Tool is not issued'));
      tool.status = 'available';
      tool.issuedTo = null;
      saveTools(tools);
      resolve(tool);
    }, 300);
  });
} 