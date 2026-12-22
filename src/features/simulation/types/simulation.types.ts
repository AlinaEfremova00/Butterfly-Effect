export interface WorldStat { id:string; label:string; value:number; unit:string; description:string; delta:number; reason:string; eventIds:string[]; }
export interface TimelineEvent { id:string; year:number; realTitle:string; alternativeTitle:string; realDescription:string; alternativeDescription:string; impact:string; }
export interface Consequence { id:string; title:string; year:number|string; description:string; eventId?:string; }
export interface AlternativeNews { id:string; publication:string; headline:string; date:string; category:string; summary:string; body:string; image:string; }
export interface SimulationResult { id:string; title:string; eventYear:number; originalEvent:string; alternativeOutcome:string; divergence:string; description:string; image:string; stats:WorldStat[]; events:TimelineEvent[]; consequences:Consequence[]; news:AlternativeNews[]; }
