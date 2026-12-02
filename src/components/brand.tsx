import Image from 'next/image';
export function Brand({large=false}:{large?:boolean}){return <span className={'brand '+(large?'brand-large':'')}><Image src="/assets/mark.svg" alt="" width={large?180:63} height={large?156:55} priority/><span><span className="brand-title">SATARA</span><span className="brand-subtitle">Sastra Nusantara</span></span></span>}
