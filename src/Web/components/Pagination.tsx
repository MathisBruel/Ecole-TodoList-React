import React from 'react';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
    if (totalPages <= 1) return null;

    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        const maxVisible = 7;

        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= 5; i++) {
                    pages.push(i);
                }
                pages.push('...');
                pages.push(totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1);
                pages.push('...');
                for (let i = totalPages - 4; i <= totalPages; i++) {
                    pages.push(i);
                }
            } else {
                pages.push(1);
                pages.push('...');
                for (let i = currentPage - 1; i <= currentPage + 1; i++) {
                    pages.push(i);
                }
                pages.push('...');
                pages.push(totalPages);
            }
        }

        return pages;
    };

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '8px',
            marginTop: '24px',
            padding: '20px',
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid var(--border-light)',
        }}>
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                style={{
                    padding: '10px 16px',
                    background: currentPage === 1 ? 'var(--bg-secondary)' : 'var(--gradient-primary)',
                    color: currentPage === 1 ? 'var(--text-secondary)' : 'white',
                    border: 'none',
                    borderRadius: 'var(--radius-md)',
                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                    fontWeight: '600',
                    fontSize: '14px',
                    fontFamily: 'Poppins, sans-serif',
                    transition: 'all 0.2s ease',
                    opacity: currentPage === 1 ? 0.5 : 1
                }}
            >
                ← Précédent
            </button>

            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                {getPageNumbers().map((page, index) => {
                    if (page === '...') {
                        return (
                            <span
                                key={`ellipsis-${index}`}
                                style={{
                                    padding: '10px 12px',
                                    color: 'var(--text-secondary)',
                                    fontWeight: '600'
                                }}
                            >
                                ...
                            </span>
                        );
                    }

                    return (
                        <button
                            key={page}
                            onClick={() => onPageChange(page as number)}
                            style={{
                                padding: '10px 14px',
                                background: currentPage === page ? 'var(--gradient-primary)' : 'var(--bg-secondary)',
                                color: currentPage === page ? 'white' : 'var(--text-primary)',
                                border: 'none',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                                fontWeight: '600',
                                fontSize: '14px',
                                fontFamily: 'Poppins, sans-serif',
                                transition: 'all 0.2s ease',
                                minWidth: '40px'
                            }}
                        >
                            {page}
                        </button>
                    );
                })}
            </div>

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                style={{
                    padding: '10px 16px',
                    background: currentPage === totalPages ? 'var(--bg-secondary)' : 'var(--gradient-primary)',
                    color: currentPage === totalPages ? 'var(--text-secondary)' : 'white',
                    border: 'none',
                    borderRadius: 'var(--radius-md)',
                    cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                    fontWeight: '600',
                    fontSize: '14px',
                    fontFamily: 'Poppins, sans-serif',
                    transition: 'all 0.2s ease',
                    opacity: currentPage === totalPages ? 0.5 : 1
                }}
            >
                Suivant →
            </button>

            <div style={{
                marginLeft: '16px',
                padding: '10px 16px',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-md)',
                fontSize: '14px',
                fontWeight: '500',
                color: 'var(--text-secondary)'
            }}>
                Page {currentPage} sur {totalPages}
            </div>
        </div>
    );
}

