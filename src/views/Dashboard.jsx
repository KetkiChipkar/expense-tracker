import SummaryCards from '../components/SummaryCards';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import Insights from '../components/Insights';
import CategoryDonut from '../components/CategoryDonut';

export default function Dashboard({ stats, onAdd, listProps, onViewAll }) {
  return (
    <>
      <h1 className="sr-only">Dashboard</h1>
      <SummaryCards stats={stats} />

      <div className="dashboard-grid">
        <div className="area-form card">
          <TransactionForm onSubmit={onAdd} />
        </div>
        <div className="area-list">
          <TransactionList {...listProps} limit={6} onViewAll={onViewAll} />
        </div>
        <div className="area-insights">
          <Insights stats={stats} />
        </div>
        <div className="area-category">
          <CategoryDonut stats={stats} />
        </div>
      </div>
    </>
  );
}
