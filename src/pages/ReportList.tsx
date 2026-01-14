import { Button, Table, Tag } from 'antd'
import type { TableProps } from 'antd'
import DashboardLayout from '../layouts/DashboardLayout'

interface ReportRecord {
  key: string
  region: string
  location: string
  locationType: string
  inspector: string
  checklist: string
  summary: string
  score: number
  inspectedAt: string
}

const columns: TableProps<ReportRecord>['columns'] = [
  {
    title: '區域',
    dataIndex: 'region',
    key: 'region',
  },
  {
    title: '地點',
    dataIndex: 'location',
    key: 'location',
  },
  {
    title: '地點類型',
    dataIndex: 'locationType',
    key: 'locationType',
    render: (value) => <Tag color="gold">{value}</Tag>,
  },
  {
    title: '巡檢人員',
    dataIndex: 'inspector',
    key: 'inspector',
  },
  {
    title: '巡檢表',
    dataIndex: 'checklist',
    key: 'checklist',
  },
  {
    title: '巡檢總評',
    dataIndex: 'summary',
    key: 'summary',
  },
  {
    title: '巡檢得分',
    dataIndex: 'score',
    key: 'score',
  },
  {
    title: '巡檢日期',
    dataIndex: 'inspectedAt',
    key: 'inspectedAt',
  },
  {
    title: '操作',
    key: 'actions',
    render: () => (
      <div className="table-actions">
        <Button type="link">查看</Button>
        <Button type="link">編輯</Button>
      </div>
    ),
  },
]

const dataSource: ReportRecord[] = [
  {
    key: '1',
    region: '北區',
    location: '台北站前店',
    locationType: '門市',
    inspector: '王小明',
    checklist: '門市營運巡檢',
    summary: '良好',
    score: 92,
    inspectedAt: '2024-09-12',
  },
  {
    key: '2',
    region: '中區',
    location: '台中物流中心',
    locationType: '倉儲',
    inspector: '陳美玲',
    checklist: '安全衛生巡檢',
    summary: '需改善',
    score: 76,
    inspectedAt: '2024-09-10',
  },
  {
    key: '3',
    region: '南區',
    location: '高雄臨港廠',
    locationType: '工廠',
    inspector: '林志豪',
    checklist: '設備維護巡檢',
    summary: '優良',
    score: 98,
    inspectedAt: '2024-09-08',
  },
]

function ReportList() {
  return (
    <DashboardLayout
      pageTitle="巡檢報表"
      pageDescription="快速檢視各區域巡檢結果與得分。"
      headerAction={<Button type="primary">新增巡檢</Button>}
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

export default ReportList
