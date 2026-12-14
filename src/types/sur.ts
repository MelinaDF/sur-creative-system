export type WindowRoute =
  | 'escritorio'
  | 'proyectos'
  | 'estudio'
  | 'ai-lab'
  | 'project-01'
  | 'project-02'
  | 'project-03'
  | 'project-04'
  | 'project-05'
  | 'project-06'
  | 'project-07'
  | 'project-08'
  | 'project-09'
  | 'project-10'
  | 'project-11';

export type ProjectCategory = 'all' | 'fotovideo' | 'web' | 'grafico' | 'infografia';

export interface ProjectMeta {
  id: WindowRoute;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  searchKeywords: string;
  folderTabColor: string;
  folderBodyColor: string;
}

export interface AiLabToolSpec {
  id: string;
  name: string;
  section: 'ia' | 'otras';
  role: string;
  description: string;
  usedInProjects: { route: WindowRoute; label: string }[];
}

export interface MediaModalState {
  title: string;
  subtitle: string;
  aspect: '16:9' | '9:16' | '1:1' | '4:5' | '3:4';
  description: string;
  type: 'image' | 'video' | 'audio' | 'external';
  imageUrl?: string;
  videoUrl?: string;
  caption?: string;
  accentColor?: string;
}
