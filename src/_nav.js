import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilSpeedometer,
  cilUser,
  cilLayers,
  cilSettings,
  cilList,
  cilChart,
  cilBolt,
  cilHistory,
  cilCreditCard,
  cilClock,
  cilPeople,
  cilUserFollow,
  cilUserPlus,
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
  },

  {
    component: CNavTitle,
    name: 'Gestion',
  },

  {
    component: CNavGroup,
    name: 'Utilisateurs',
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Agents',
        to: '/users/agents',
        icon: <CIcon icon={cilPeople} className="nav-icon" />,
      },
      {
        component: CNavItem,
        name: 'Qualité',
        to: '/users/qualite',
        icon: <CIcon icon={cilUserFollow} className="nav-icon" />,
      },
      {
        component: CNavItem,
        name: 'Clients',
        to: '/users/clients',
        icon: <CIcon icon={cilUserPlus} className="nav-icon" />,
      },
      {
        component: CNavItem,
        name: 'Admins',
        to: '/users/admins',
        icon: <CIcon icon={cilUser} className="nav-icon" />,
      },
    ],
  },

  {
    component: CNavItem,
    name: 'Produits & Campagnes',
    to: '/produits',
    icon: <CIcon icon={cilLayers} customClassName="nav-icon" />,
  },

  {
    component: CNavItem,
    name: 'Configuration',
    to: '/configuration',
    icon: <CIcon icon={cilSettings} customClassName="nav-icon" />,
  },

  {
    component: CNavItem,
    name: 'Leads',
    to: '/leads',
    icon: <CIcon icon={cilList} customClassName="nav-icon" />,
  },

  {
    component: CNavTitle,
    name: 'Analyse & Contrôle',
  },

  {
    component: CNavItem,
    name: 'Reporting',
    to: '/reporting',
    icon: <CIcon icon={cilChart} customClassName="nav-icon" />,
  },

  {
    component: CNavItem,
    name: 'Automatisations',
    to: '/automatisations',
    icon: <CIcon icon={cilBolt} customClassName="nav-icon" />,
  },

  {
    component: CNavItem,
    name: 'Audit',
    to: '/audit',
    icon: <CIcon icon={cilHistory} customClassName="nav-icon" />,
  },

  {
    component: CNavTitle,
    name: 'Finance & RH',
  },

  {
    component: CNavItem,
    name: 'Facturation',
    to: '/facturation',
    icon: <CIcon icon={cilCreditCard} customClassName="nav-icon" />,
  },

  {
    component: CNavItem,
    name: 'Pointage',
    to: '/pointage',
    icon: <CIcon icon={cilClock} customClassName="nav-icon" />,
  },
]

export default _nav
