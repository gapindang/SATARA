'use client';
import { useState, type CSSProperties, type SVGProps } from 'react';
import { ArrowLeft as FallbackArrowLeft, ArrowRight as FallbackArrowRight, Award as FallbackAward, Bell as FallbackBell, BookOpen as FallbackBookOpen, Check as FallbackCheck, CheckCircle2 as FallbackCheckCircle2, ChevronDown as FallbackChevronDown, ChevronLeft as FallbackChevronLeft, ChevronRight as FallbackChevronRight, ChevronUp as FallbackChevronUp, CircleHelp as FallbackCircleHelp, ClipboardCheck as FallbackClipboardCheck, Compass as FallbackCompass, Copy as FallbackCopy, Download as FallbackDownload, Drama as FallbackDrama, ExternalLink as FallbackExternalLink, Eye as FallbackEye, EyeOff as FallbackEyeOff, Feather as FallbackFeather, Gamepad2 as FallbackGamepad2, Globe2 as FallbackGlobe2, GraduationCap as FallbackGraduationCap, Headphones as FallbackHeadphones, Home as FallbackHome, Leaf as FallbackLeaf, LibraryBig as FallbackLibraryBig, Lightbulb as FallbackLightbulb, LoaderCircle as FallbackLoaderCircle, LockKeyhole as FallbackLockKeyhole, LogIn as FallbackLogIn, LogOut as FallbackLogOut, Mail as FallbackMail, MapPin as FallbackMapPin, Maximize2 as FallbackMaximize2, Menu as FallbackMenu, Mic as FallbackMic, Minus as FallbackMinus, Mountain as FallbackMountain, PenLine as FallbackPenLine, Play as FallbackPlay, Plus as FallbackPlus, Radio as FallbackRadio, RotateCcw as FallbackRotateCcw, Save as FallbackSave, Search as FallbackSearch, Send as FallbackSend, Square as FallbackSquare, Trophy as FallbackTrophy, UserRound as FallbackUserRound, Users as FallbackUsers, X as FallbackX } from 'lucide-react';
const fallbackIcons={ArrowLeft:FallbackArrowLeft,ArrowRight:FallbackArrowRight,Award:FallbackAward,Bell:FallbackBell,BookOpen:FallbackBookOpen,Check:FallbackCheck,CheckCircle2:FallbackCheckCircle2,ChevronDown:FallbackChevronDown,ChevronLeft:FallbackChevronLeft,ChevronRight:FallbackChevronRight,ChevronUp:FallbackChevronUp,CircleHelp:FallbackCircleHelp,ClipboardCheck:FallbackClipboardCheck,Compass:FallbackCompass,Copy:FallbackCopy,Download:FallbackDownload,Drama:FallbackDrama,ExternalLink:FallbackExternalLink,Eye:FallbackEye,EyeOff:FallbackEyeOff,Feather:FallbackFeather,Gamepad2:FallbackGamepad2,Globe2:FallbackGlobe2,GraduationCap:FallbackGraduationCap,Headphones:FallbackHeadphones,Home:FallbackHome,Leaf:FallbackLeaf,LibraryBig:FallbackLibraryBig,Lightbulb:FallbackLightbulb,LoaderCircle:FallbackLoaderCircle,LockKeyhole:FallbackLockKeyhole,LogIn:FallbackLogIn,LogOut:FallbackLogOut,Mail:FallbackMail,MapPin:FallbackMapPin,Maximize2:FallbackMaximize2,Menu:FallbackMenu,Mic:FallbackMic,Minus:FallbackMinus,Mountain:FallbackMountain,PenLine:FallbackPenLine,Play:FallbackPlay,Plus:FallbackPlus,Radio:FallbackRadio,RotateCcw:FallbackRotateCcw,Save:FallbackSave,Search:FallbackSearch,Send:FallbackSend,Square:FallbackSquare,Trophy:FallbackTrophy,UserRound:FallbackUserRound,Users:FallbackUsers,X:FallbackX};
import { iconNames, iconUrl } from '@/lib/icon-sources';
type IconProps=Omit<SVGProps<SVGSVGElement>,'ref'> & {size?:number|string;strokeWidth?:number|string;absoluteStrokeWidth?:boolean};
function onlineIcon(name:keyof typeof iconNames){
 const Fallback=fallbackIcons[name];
 function OnlineIcon({size=24,className='',style,color,strokeWidth=2,absoluteStrokeWidth,...props}:IconProps){
  const [loaded,setLoaded]=useState(false);
  const source=iconUrl(iconNames[name]);
  const label=props['aria-label'];
  return <span className={'icon '+className} aria-hidden={label?undefined:true} aria-label={label} role={label?'img':undefined} data-icon={iconNames[name]} data-icon-source={source} style={{width:size,height:size,color,display:'inline-flex',position:'relative',flexShrink:0,verticalAlign:'middle',...style} as CSSProperties}>
   <Fallback {...props} size={size} strokeWidth={strokeWidth} absoluteStrokeWidth={absoluteStrokeWidth} aria-hidden="true" style={{display:loaded?'none':'block',width:'100%',height:'100%'}}/>
   {loaded&&<span className="online-icon-shape" aria-hidden="true" style={{position:'absolute',inset:0,backgroundColor:'currentColor',maskImage:'url("'+source+'")',WebkitMaskImage:'url("'+source+'")',maskSize:'100% 100%',WebkitMaskSize:'100% 100%',maskRepeat:'no-repeat',WebkitMaskRepeat:'no-repeat'}}/>}
   {/* The image verifies loading; the mask preserves the parent's text color. */}
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img src={source} alt="" hidden width={24} height={24} decoding="async" referrerPolicy="no-referrer" onLoad={()=>setLoaded(true)} onError={()=>setLoaded(false)}/>
  </span>;
 }
 OnlineIcon.displayName='Iconify'+name;
 return OnlineIcon;
}
export const ArrowLeft=onlineIcon('ArrowLeft');
export const ArrowRight=onlineIcon('ArrowRight');
export const Award=onlineIcon('Award');
export const Bell=onlineIcon('Bell');
export const BookOpen=onlineIcon('BookOpen');
export const Check=onlineIcon('Check');
export const CheckCircle2=onlineIcon('CheckCircle2');
export const ChevronDown=onlineIcon('ChevronDown');
export const ChevronLeft=onlineIcon('ChevronLeft');
export const ChevronRight=onlineIcon('ChevronRight');
export const ChevronUp=onlineIcon('ChevronUp');
export const CircleHelp=onlineIcon('CircleHelp');
export const ClipboardCheck=onlineIcon('ClipboardCheck');
export const Compass=onlineIcon('Compass');
export const Copy=onlineIcon('Copy');
export const Download=onlineIcon('Download');
export const Drama=onlineIcon('Drama');
export const ExternalLink=onlineIcon('ExternalLink');
export const Eye=onlineIcon('Eye');
export const EyeOff=onlineIcon('EyeOff');
export const Feather=onlineIcon('Feather');
export const Gamepad2=onlineIcon('Gamepad2');
export const Globe2=onlineIcon('Globe2');
export const GraduationCap=onlineIcon('GraduationCap');
export const Headphones=onlineIcon('Headphones');
export const Home=onlineIcon('Home');
export const Leaf=onlineIcon('Leaf');
export const LibraryBig=onlineIcon('LibraryBig');
export const Lightbulb=onlineIcon('Lightbulb');
export const LoaderCircle=onlineIcon('LoaderCircle');
export const LockKeyhole=onlineIcon('LockKeyhole');
export const LogIn=onlineIcon('LogIn');
export const LogOut=onlineIcon('LogOut');
export const Mail=onlineIcon('Mail');
export const MapPin=onlineIcon('MapPin');
export const Maximize2=onlineIcon('Maximize2');
export const Menu=onlineIcon('Menu');
export const Mic=onlineIcon('Mic');
export const Minus=onlineIcon('Minus');
export const Mountain=onlineIcon('Mountain');
export const PenLine=onlineIcon('PenLine');
export const Play=onlineIcon('Play');
export const Plus=onlineIcon('Plus');
export const Radio=onlineIcon('Radio');
export const RotateCcw=onlineIcon('RotateCcw');
export const Save=onlineIcon('Save');
export const Search=onlineIcon('Search');
export const Send=onlineIcon('Send');
export const Square=onlineIcon('Square');
export const Trophy=onlineIcon('Trophy');
export const UserRound=onlineIcon('UserRound');
export const Users=onlineIcon('Users');
export const X=onlineIcon('X');

export function GoogleMark({size=19}:{size?:number}){const [failed,setFailed]=useState(false);return <span className="icon google-mark" aria-hidden="true" style={{width:size,height:size,display:'inline-flex',flexShrink:0}}>{failed?<fallbackIcons.LogIn size={size}/>:<img src="https://api.iconify.design/logos/google-icon.svg" alt="" width={size} height={size} referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>}</span>}
