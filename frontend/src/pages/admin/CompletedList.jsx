import ApplicationTable from '../../components/ApplicationTable'

export default function CompletedList() {
  return <ApplicationTable title="✅ 已完成" params={{ status: 'completed' }} showPayment />
}
