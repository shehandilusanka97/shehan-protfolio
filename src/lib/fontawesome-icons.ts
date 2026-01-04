import { 
  faArrowRight, 
  faArrowLeft, 
  faCirclePlay, 
  faChevronDown, 
  faDownload, 
  faPalette, 
  faCode, 
  faChartLine, 
  faLocationDot, 
  faEnvelope, 
  faPhone, 
  faPaperPlane,
  faCheck,
  faTimes,
  faSpinner
} from "@fortawesome/free-solid-svg-icons";
import { 
  faDribbble, 
  faInstagram, 
  faLinkedin, 
  faGithub 
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export { FontAwesomeIcon };

// export {
//   faArrowRight,
//   faArrowLeft,
//   faCirclePlay,
//   faChevronDown,
//   faDownload,
//   faPalette,
//   faCode,
//   faChartLine,
//   faLocationDot,
//   faEnvelope,
//   faPhone,
//   faPaperPlane,
//   faCheck,
//   faTimes,
//   faDribbble,
//   faInstagram,
//   faLinkedin,
//   faGithub
// };

export const ServiceIcons = {
  'fa-palette': faPalette,
  'fa-code': faCode,
  'fa-chart-line': faChartLine,
} as const;

export const SocialIcons = {
  'envelope': faEnvelope,
  'linkedin': faLinkedin,
  'github': faGithub,
  'dribbble': faDribbble,
  'instagram': faInstagram,
} as const;

// Export all icons as a single object for convenience
export const Icons = {
  faArrowRight,
  faArrowLeft,
  faCirclePlay,
  faChevronDown,
  faDownload,
  faPalette,
  faCode,
  faChartLine,
  faLocationDot,
  faEnvelope,
  faPhone,
  faPaperPlane,
  faCheck,
  faTimes,
  faSpinner,
  faDribbble,
  faInstagram,
  faLinkedin,
  faGithub
} as const;