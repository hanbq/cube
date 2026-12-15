import React from 'react';
import Header from './Header';
import Main from './Main';
import Menu from './Menu';
import { Box } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../../services/authService';
import { useAuthStore } from '../../store/authStore';

interface HomeProps {
  navigate?: (path: string) => void;
  currentPath?: string;
  userName?: string;
  clearAuth?: () => void;
}

class HomeClass extends React.Component<HomeProps> {
  handleLogout = async () => {
    try {
      // 调用后端 logout 接口并清除本地存储
      await authService.logout();
    } catch (error) {
      console.error('退出登录失败:', error);
    } finally {
      this.props.clearAuth?.();
      this.props.navigate?.('/login');
    }
  };

  handleNavigate = (path: string) => {
    if (this.props.navigate) {
      this.props.navigate(path);
    }
  };

  render() {
    const { userName = 'User' } = this.props;

    return (
      <Box
        sx={{
          width: '100vw',
          height: '100vh',
          position: 'fixed',
          top: 0,
          left: 0,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <Box sx={{ flexShrink: 0 }}>
          <Header userName={userName} notificationCount={3} onLogout={this.handleLogout} />
        </Box>
        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
            overflow: 'hidden',
            backgroundColor: 'background.default',
          }}
        >
          <Box sx={{ flexShrink: 0, overflow: 'auto' }}>
            <Menu onNavigate={this.handleNavigate} currentPath={this.props.currentPath} />
          </Box>
          <Box
            sx={{
              flexGrow: 1,
              overflow: 'auto',
              backgroundColor: 'background.paper',
            }}
          >
            <Main />
          </Box>
        </Box>
      </Box>
    );
  }
}

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const [userName, setUserName] = React.useState<string>('');

  // 检查认证状态并获取用户信息
  React.useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login', { replace: true });
      return;
    }

    // 获取用户信息
    try {
      const userInfo = authService.getUserInfo();
      if (userInfo?.username) {
        setUserName(userInfo.username);
      } else {
        console.warn('[Home] 用户信息不完整，使用默认用户名', userInfo);
        setUserName('User');
      }
    } catch (error) {
      console.error('[Home] 获取用户信息失败:', error);
      setUserName('User');
    }
  }, [navigate]);

  return (
    <HomeClass
      navigate={navigate}
      currentPath={location.pathname}
      userName={userName}
      clearAuth={clearAuth}
    />
  );
}