self.onmessage=({data:[pattern,flags,group,text]})=>{
  try{
    const re=new RegExp(pattern,flags.includes('g')?flags:flags+'g');
    const matches=[];
    let size=0;
    for(const match of text.matchAll(re)){
      if(group>=match.length)throw Error('No such capture group.');
      const value=match[group]??'';
      size+=value.length;
      if(matches.length>=10000||size>2000000)throw Error('Too many results. Narrow the match.');
      matches.push(value);
    }
    self.postMessage({matches});
  }catch(e){self.postMessage({error:e.message});}
};
