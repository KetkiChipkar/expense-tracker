import MonthlyChart from '../components/MonthlyChart';
import Insights from '../components/Insights';
import CategoryDonut from '../components/CategoryDonut';

export default function Analytics({ stats }) {
  return (
    <>
      <div className="page-head">
        <h1>Analytics</h1>
        <p>See how your money moves over time.</p>
      </div>

      <div className="analytics-grid">
        <div className="span-full">
          <MonthlyChart data={stats.monthly} />
        </div>
        <Insights stats={stats} extended />
        <CategoryDonut stats={stats} />
      </div>
    </>
  );
}
