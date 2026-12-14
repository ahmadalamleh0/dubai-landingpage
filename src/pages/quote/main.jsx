import { mount } from '../../shared/mount.jsx';
import './fonts.css';
import QuotePage from './QuotePage.jsx';

// Wraptors Dubai ad tags for this page only (public IDs, safe in the source).
// They load only on the production hostnames below: never on localhost,
// preview deploys or any other domain (see loadTags in shared/tracking.js).
mount(QuotePage, {
  tags: {
    gtm: 'GTM-KSZ69NTX', // Google Tag Manager container
    pixel: '1163867172894172', // Meta Pixel
    hosts: ['wraptorsdubai.com', 'www.wraptorsdubai.com'],
  },
});
