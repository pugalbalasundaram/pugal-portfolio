import type { ComponentType } from 'react';
import ProgrammingVisual from './ProgrammingVisual';
import MachineLearningVisual from './MachineLearningVisual';
import LLMEngineeringVisual from './LLMEngineeringVisual';
import AIAgentVisual from './AIAgentVisual';
import RetrievalVisual from './RetrievalVisual';
import BackendVisual from './BackendVisual';
import EventPlanningVisual from './EventPlanningVisual';
import ChessVisual from './ChessVisual';
import CommunicationVisual from './CommunicationVisual';
import ExtemporeVisual from './ExtemporeVisual';
import DancerVisual from './DancerVisual';
import BadmintonVisual from './BadmintonVisual';
import FormGenProVisual from './FormGenProVisual';
import DataOddaVisual from './DataOddaVisual';
import HeisenParseVisual from './HeisenParseVisual';
import DwieVisual from './DwieVisual';

export const skillVisuals: Record<string, ComponentType> = {
  programming: ProgrammingVisual, ml: MachineLearningVisual, llm: LLMEngineeringVisual,
  agents: AIAgentVisual, retrieval: RetrievalVisual, backend: BackendVisual,
};
export const achievementVisuals: Record<string, ComponentType> = {
  events: EventPlanningVisual, chess: ChessVisual, communication: CommunicationVisual,
  extempore: ExtemporeVisual, dancer: DancerVisual, badminton: BadmintonVisual,
};
export const projectVisuals: Record<string, ComponentType> = {
  formgenpro: FormGenProVisual, dataodda: DataOddaVisual, heisenparse: HeisenParseVisual, dwie: DwieVisual,
};
