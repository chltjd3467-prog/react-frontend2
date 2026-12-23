import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router';
import { listMyLoans, returnLoan } from '../api/loans';
import ErrorMessage from '../components/ErrorMessage';
import { useAsync } from '../hooks/useAsync';
import { formatDate } from '../utils/date';

export default function MyLoansPage() {
    // const [loans, setLoans] = useState([]);
    const [error, setError] = useState(null);

    const { data: loans = [], error: loadError, reload } = useAsync(signal => listMyLoans(signal), []);

    // const load = useCallback((signal) => {
    //     return listMyLoans(signal)
    //         .then(setLoans)
    //         .catch((err) => {
    //             if (err.name !== 'CanceledError') setError(err);
    //         });
    // }, []);

    // useEffect(() => {
    //     const controller = new AbortController();
    //     load(controller.signal);
    //     return () => controller.abort();
    // }, [load]);

    async function handleReturn(loanId) {
        setError(null);
        try {
            await returnLoan(loanId);
            // await load();
            reload();
        } catch (err) {
            setError(err);
        }
    }

    const active = loans.filter((loan) => !loan.returned_at);

    return (
        <section>
            <h1>내 대여</h1>
            <p className="muted">현재 대여 중 {active.length}권 / 최대 3권</p>
            <ErrorMessage error={loadError ?? error} />
            <table className="table">
                <thead>
                    <tr>
                        <th>도서</th>
                        <th>대여 시각</th>
                        <th>반납 시각</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {loans.map((loan) => (
                        <tr key={loan.id}>
                            <td>
                                <Link to={`/books/${loan.book.id}`}>{loan.book.title}</Link>
                            </td>
                            <td>{formatDate(loan.loaned_at)}</td>
                            <td>{formatDate(loan.returned_at)}</td>
                            <td>{!loan.returned_at && <button onClick={() => handleReturn(loan.id)}>반납</button>}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}
