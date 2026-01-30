import React from 'react';
import { FavoritesListProps } from '../types/currency.types';
import style from "./CurrencyConverter.module.css";

export const FavoritesList: React.FC<FavoritesListProps> = ({
                                                                favorites,
                                                                onSelect,
                                                                onRemove
                                                            }) => {
    if (favorites.length === 0) {
        return (
            <div className={style.favoritesCard}>
                <h3>⭐ Избранное</h3>
                <p className={style.emptyMessage}>Избранного пока нет</p>
            </div>
        );
    }

    return (
        <div className={style.favoritesCard}>
            <h3>⭐ Избранное ({favorites.length})</h3>

            <div className={style.favoritesList}>
                {favorites.map((pair) => (
                    <div key={pair.id} className={style.favoriteItem}>
                        <button
                            onClick={() => onSelect(pair)}
                            className={style.favoriteSelect}
                            title={`Convert ${pair.from} to ${pair.to}`}
                        >
                            <span className={style.pair}>{pair.from}/{pair.to}</span>
                        </button>
                        <button
                            onClick={() => onRemove(pair.id)}
                            className={style.removeFavorite}
                            title="Remove from favorites"
                        >
                            ×
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};