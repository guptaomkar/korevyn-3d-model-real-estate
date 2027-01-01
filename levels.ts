export function homeAt(level:number){
 return level===7||level===14?0:level<=6?1:level<=13?2:3
}
export function description(level:number){
 const home=homeAt(level)
 return home?'Home 0'+home+' · '+(home===1?'2 BHK':'1 BHK'):level===7?'Fitness studio':'Function hall'
}
