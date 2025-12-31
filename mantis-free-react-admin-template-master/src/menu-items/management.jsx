// assets
import UserOutlined from '@ant-design/icons/UserOutlined';
import TeamOutlined from '@ant-design/icons/TeamOutlined';
import EnvironmentOutlined from '@ant-design/icons/EnvironmentOutlined';

// icons
const icons = {
  UserOutlined,
  TeamOutlined,
  EnvironmentOutlined
};

// ==============================|| MENU ITEMS - MANAGEMENT ||============================== //

const management = {
  id: 'group-management',
  title: 'Management',
  type: 'group',
  children: [
    {
      id: 'users',
      title: 'Users',
      type: 'item',
      url: '/users',
      icon: icons.UserOutlined,
      breadcrumbs: false,
      adminOnly: true
    },
    {
      id: 'land-owners',
      title: 'Land Owners',
      type: 'item',
      url: '/land-owners',
      icon: icons.TeamOutlined,
      breadcrumbs: false
    },
    {
      id: 'forest-areas',
      title: 'Forest Areas',
      type: 'item',
      url: '/forest-areas',
      icon: icons.EnvironmentOutlined,
      breadcrumbs: false
    }
  ]
};

export default management;

