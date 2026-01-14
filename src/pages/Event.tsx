import { Button, Table, Tag } from 'antd'
import type { TableProps } from 'antd'
import DashboardLayout from '../layouts/DashboardLayout'

interface EventRecord {
  key: string
  status: string
  region: string
  location: string
  eventName: string
  checklist: string
  sender: string
  submittedAt: string
}

const columns: TableProps<EventRecord>['columns'] = [
  {
    title: '事件狀態',
    dataIndex: 'status',
    key: 'status',
    render: (value) => {
      const color = value === '處理中' ? 'blue' : value === '已結案' ? 'green' : 'red'
      return <Tag color={color}>{value}</Tag>
    },
  },
  {
    title: '區域',
    dataIndex: 'region',
    key: 'region',
  },
  {
    title: '巡檢地點',
    dataIndex: 'location',
    key: 'location',
  },
  {
    title: '事件名稱',
    dataIndex: 'eventName',
    key: 'eventName',
  },
  {
    title: '巡檢表',
    dataIndex: 'checklist',
    key: 'checklist',
  },
  {
    title: '送出人',
    dataIndex: 'sender',
    key: 'sender',
  },
  {
    title: '送出時間',
    dataIndex: 'submittedAt',
    key: 'submittedAt',
  },
  {
    title: '操作',
    key: 'actions',
    render: () => (
      <div className="table-actions">
        <Button type="link">查看</Button>
        <Button type="link">指派</Button>
      </div>
    ),
  },
]

const dataSource: EventRecord[] = [
  {
    key: '1',
    status: '處理中',
    region: '北區',
    location: '台北站前店',
    eventName: '出入口燈光故障',
    checklist: '安全衛生巡檢',
    sender: '王小明',
    submittedAt: '2024-09-12 09:30',
  },
  {
    key: '2',
    status: '待處理',
    region: '中區',
    location: '台中物流中心',
    eventName: '消防設備異常',
    checklist: '消防安全巡檢',
    sender: '陳美玲',
    submittedAt: '2024-09-11 16:10',
  },
  {
    key: '3',
    status: '已結案',
    region: '南區',
    location: '高雄臨港廠',
    eventName: '電梯維護完成',
    checklist: '設備維護巡檢',
    sender: '林志豪',
    submittedAt: '2024-09-09 14:25',
  },
]

function Event() {
  return (
    <DashboardLayout
      pageTitle="事件列表"
      pageDescription="查看巡檢事件的處理狀態與提交紀錄。"
      headerAction={<Button type="primary">建立事件</Button>}
    >
      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={{ pageSize: 5 }}
        scroll={{ x: 960 }}
      />
    </DashboardLayout>
  )
}

export default Event
