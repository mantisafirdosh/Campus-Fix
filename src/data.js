/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { generateAvatar } from './utils.js';

export const initialStaff = [
  {
    id: 'ST-101',
    name: 'Lead Electrician',
    role: 'Lead Systems Specialist',
    department: 'Electrical',
    status: 'Available Now',
    statusColor: 'green',
    image: generateAvatar('Lead Electrician'),
    currentLocation: 'ADC RJY',
    specialization: 'Electronics'
  },
  {
    id: 'ST-102',
    name: 'Senior Field Tech',
    role: 'Senior Maintenance Engineer',
    department: 'Electrical',
    status: 'On-Site',
    statusColor: 'amber',
    image: generateAvatar('Senior Field Tech'),
    currentLocation: 'ADC AKP',
    specialization: 'Computer'
  },
  {
    id: 'ST-103',
    name: 'HVAC Duty Specialist',
    role: 'HVAC Specialist',
    department: 'HVAC',
    status: 'In Meeting',
    statusColor: 'red',
    image: generateAvatar('HVAC Duty Specialist'),
    currentLocation: 'ADC ASL',
    specialization: 'Physics'
  },
  {
    id: 'ST-104',
    name: 'Plumbing Inspector',
    role: 'Lead Plumber',
    department: 'Plumbing',
    status: 'Available Now',
    statusColor: 'green',
    image: generateAvatar('Plumbing Inspector'),
    currentLocation: 'ADC RJY',
    specialization: 'Chemistry'
  },
  {
    id: 'ST-105',
    name: 'Robotics Lead Specialist',
    role: 'Robotics Lab Engineer',
    department: 'Engineering',
    status: 'Available Now',
    statusColor: 'green',
    image: generateAvatar('Robotics Specialist'),
    currentLocation: 'ADC KKD',
    specialization: 'Robotics'
  },
  {
    id: 'ST-106',
    name: 'Custodial & Sanitizer',
    role: 'Washrooms Integrity Lead',
    department: 'Custodial',
    status: 'Available Now',
    statusColor: 'green',
    image: generateAvatar('Sanitation Specialist'),
    currentLocation: 'AWDC ASL',
    specialization: 'Custodial/Washrooms'
  },
];

export const initialTickets = [];
