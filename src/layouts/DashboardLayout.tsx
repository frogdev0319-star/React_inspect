import { Button, Layout, Menu } from 'antd'
import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { MenuFoldOutlined, MenuUnfoldOutlined, FileTextOutlined, UnorderedListOutlined } from '@ant-design/icons'
import type { ReactNode } from 'react'

const menuItems = [
  { key: '/dashboard', label: '巡檢報告', icon: <FileTextOutlined /> },
  { key: '/event', label: '事件列表', icon: <UnorderedListOutlined /> },
]

interface DashboardLayoutProps {
  children: React.ReactNode
  pageTitle?: string
  pageDescription?: string
  headerAction?: ReactNode
}

function DashboardLayout({
  children,
  pageTitle,
  pageDescription,
  headerAction,
}: DashboardLayoutProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem('authToken')
    navigate('/login', { replace: true })
  }

  return (
    <Layout className="dashboard-layout">
      <Layout.Sider
        width={240}
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        trigger={null}
        className="dashboard-sider"
      >
        <div className="sider-title">
          {collapsed ? '巡檢' : '巡檢系統 Inspect'}
        </div>
        <Button
          type="text"
          onClick={() => setCollapsed(!collapsed)}
          className="collapse-btn"
        >
          {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        </Button>

        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems.map((item) => ({
            key: item.key,
            label: item.label,
            icon: item.icon,
            onClick: () => navigate(item.key),
          }))}
        />
        {!collapsed && (
          <div className="sider-footer">
            <div className="sider-user">
              <div className="sider-name">使用者</div>
              <div className="sider-role">一般使用者</div>
            </div>
            <Button danger block onClick={handleLogout}>
              登出
            </Button>
          </div>
        )}
      </Layout.Sider>
      <Layout className="report-page">
        <Layout.Content>
          {pageTitle && (
            <div className="page-header">
              <div>
                <h1>{pageTitle}</h1>
                {pageDescription && <p>{pageDescription}</p>}
              </div>
              {headerAction && (
                <div className="page-header-action">{headerAction}</div>
              )}
            </div>
          )}
          <div className="page-body">{children}</div>
        </Layout.Content>
      </Layout>
    </Layout>
  )
}

export default DashboardLayout
