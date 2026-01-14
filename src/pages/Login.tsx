import { useEffect, useState } from 'react'
import { Button, Checkbox, Form, Input, message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/auth'
import '../App.css'

interface LoginValues {
  email: string
  password: string
  remember: boolean
}

function Login() {
  const navigate = useNavigate()
  const [form] = Form.useForm<LoginValues>()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('authToken')
    if (token) {
      navigate('/dashboard', { replace: true })
      return
    }

    const rememberedAccount = localStorage.getItem('rememberedAccount')
    const remember = localStorage.getItem('rememberMe')
    if (rememberedAccount) {
      form.setFieldsValue({
        email: rememberedAccount,
        remember: remember !== 'false',
      })
    }
  }, [form, navigate])

  const handleSubmit = async (values: LoginValues) => {
    setLoading(true)
    try {
      const payload = {
        email: values.email.trim(),
        password: values.password,
        remember: values.remember ?? true,
      }

      const result = await login(payload)
      console.log('result :>> ', result);
      const token =
        result?.token ||
        result?.accessToken ||
        result?.data?.token ||
        result?.data?.accessToken

      if (token) {
        localStorage.setItem('authToken', token)
      } else {
        localStorage.setItem('authToken', 'logged-in')
      }

      if (payload.remember) {
        localStorage.setItem('rememberedAccount', payload.email)
        localStorage.setItem('rememberMe', 'true')
      } else {
        localStorage.removeItem('rememberedAccount')
        localStorage.setItem('rememberMe', 'false')
      }

      message.success('登入成功')
      navigate('/dashboard', { replace: true })
    } catch (error: unknown) {
      const axiosError = error as { response?: { data?: { message?: string } }; message?: string }
      const errorMessage =
        axiosError?.response?.data?.message ||
        axiosError?.message ||
        '登入失敗，請稍後再試'
      message.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <div className="login-shell">
        <section className="login-brand">
          <p className="brand-eyebrow">React Login</p>
          <h1>歡迎回來</h1>
          <p className="brand-copy">
            使用你的帳號登入系統，系統會根據權限取得最新資料。
          </p>
        </section>

        <section className="login-card">
          <div className="card-header">
            <h2>會員登入</h2>
            <p>請輸入帳號與密碼</p>
          </div>

          <Form
            form={form}
            layout="vertical"
            className="login-form"
            onFinish={handleSubmit}
            initialValues={{ remember: true }}
          >
            <Form.Item
              label="帳號"
              name="email"
              rules={[
                { required: true, message: '請輸入帳號' },
                { min: 3, message: '帳號至少 3 個字' },
              ]}
            >
              <Input placeholder="輸入帳號" />
            </Form.Item>

            <Form.Item
              label="密碼"
              name="password"
              rules={[
                { required: true, message: '請輸入密碼' },
                { min: 6, message: '密碼至少 6 個字' },
              ]}
            >
              <Input type="password" placeholder="輸入密碼" />
            </Form.Item>

            <div className="login-options">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>記住我</Checkbox>
              </Form.Item>
            </div>

            <Button
              type="primary"
              className="login-submit"
              loading={loading}
              disabled={loading}
              htmlType="submit"
            >
              登入
            </Button>
          </Form>
        </section>
      </div>
    </div>
  )
}

export default Login
