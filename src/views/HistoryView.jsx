import TransactionList from '../components/TransactionList';

export default function HistoryView({ listProps }) {
  return (
    <>
      <div className="page-head">
        <h1>History</h1>
        <p>Every transaction you have added. Use the search bar above to find one.</p>
      </div>
      <TransactionList {...listProps} title="All Transactions" />
    </>
  );
}
