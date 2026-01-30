import React from 'react';
import { ConversionHistoryProps } from '../types/currency.types';
import { format } from 'date-fns';
import style from "./CurrencyConverter.module.css";

export const ConversionHistory: React.FC<ConversionHistoryProps> = ({
                                                                        conversions,
                                                                        onClear,
                                                                        onRemove
                                                                    }) => {
    if (conversions.length === 0) {
        return (
            <div className={style.historyCard}>
                <h3>📊 История конверсий</h3>
                <p className={style.emptyMessage}>Конверсий пока нет</p>
            </div>
        );
    }

    return (
        <div className={style.historyCard}>
            <div className={style.historyHeader}>
                <h3>📊 История конверсий</h3>
                <button onClick={onClear} className={style.clearButton}>
                    Очистить все
                </button>
            </div>

            <div className={style.historyList}>
                {conversions.map((conversion) => (
                    <div key={conversion.id} className={style.historyItem}>
                        <div className={style.historyMain}>
              <span className={style.amount}>
                {conversion.amount.toFixed(2)} {conversion.from}
              </span>
                            <span className={style.arrow}>→</span>
                            <span className={style.result}>
                {conversion.result.toFixed(2)} {conversion.to}
              </span>
                        </div>
                        <div className={style.historyDetails}>
                            <span className={style.rate}>1 {conversion.from} = {conversion.rate.toFixed(4)} {conversion.to}</span>
                            <span className={style.time}>
                {format(new Date(conversion.timestamp), 'HH:mm')}
              </span>
                            {onRemove && (
                                <button
                                    onClick={() => onRemove(conversion.id)}
                                    className={style.removeButton}
                                    title="Remove from history"
                                >
                                    ×
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};