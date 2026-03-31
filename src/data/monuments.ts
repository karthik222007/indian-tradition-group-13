import taj from '../assets/images/taj.jpg';
import konark from '../assets/images/konark.jpg';
import hawa from '../assets/images/hawa.jpg';
import ajanta from '../assets/images/ajanta.jpg';
import amer from '../assets/images/amer.jpg';
import sanchi from '../assets/images/sanchi.jpg';

export interface Monument {
  id: string;
  name: string;
  location: string;
  era: string;
  type: 'Temple' | 'Fort' | 'Palace' | 'Stupa' | 'Cave';
  image: string;
  description: string;
  significance: string;
}

export const monuments: Monument[] = [
  {
    id: '1',
    name: 'Taj Mahal',
    location: 'Uttar Pradesh',
    era: 'Mughal Empire',
    type: 'Palace',
    image: taj,
    description: 'An ivory-white marble mausoleum on the south bank of the Yamuna river.',
    significance: 'Symbol of eternal love and a UNESCO World Heritage site.'
  },
  {
    id: '2',
    name: 'Konark Sun Temple',
    location: 'Odisha',
    era: 'Eastern Ganga Dynasty',
    type: 'Temple',
    image: konark,
    description: 'A 13th-century Sun Temple at Konark.',
    significance: 'Famous for its chariot-like architecture.'
  },
  {
    id: '3',
    name: 'Hawa Mahal',
    location: 'Rajasthan',
    era: 'Kachwaha Dynasty',
    type: 'Palace',
    image: hawa,
    description: 'The Palace of Winds.',
    significance: 'Famous for its 953 windows.'
  },
  {
    id: '4',
    name: 'Ajanta Caves',
    location: 'Maharashtra',
    era: 'Satavahana & Vakataka',
    type: 'Cave',
    image: ajanta,
    description: 'Rock-cut Buddhist cave monuments.',
    significance: 'Ancient Indian wall paintings.'
  },
  {
    id: '5',
    name: 'Amer Fort',
    location: 'Rajasthan',
    era: 'Rajput Dynasty',
    type: 'Fort',
    image: amer,
    description: 'A majestic fort in Jaipur.',
    significance: 'Overlooks Maota Lake.'
  },
  {
    id: '6',
    name: 'Sanchi Stupa',
    location: 'Madhya Pradesh',
    era: 'Mauryan Empire',
    type: 'Stupa',
    image: sanchi,
    description: 'One of the oldest stone structures in India.',
    significance: 'Symbol of Buddhist architecture.'
  }
];