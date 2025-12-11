export enum AgentName {
  MEDICAL = "Medical Information Agent",
  APPOINTMENT = "Appointment Scheduler Agent",
  PATIENT = "Patient Management Agent",
  REPORT = "Hospital Report Generator Agent",
  COORDINATOR = "Koordinator Sistem"
}

export interface SimulationResult {
  agent: AgentName;
  intent: string;
  details: string;
  response: string;
  timestamp: string;
}

export interface AgentDefinition {
  id: string;
  name: AgentName;
  description: string;
  iconName: string;
}