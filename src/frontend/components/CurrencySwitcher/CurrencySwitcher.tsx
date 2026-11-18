// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import { useMemo } from 'react';
import getSymbolFromCurrency from 'currency-symbol-map';
import { useCurrency } from '../../providers/Currency.provider';
import * as S from './CurrencySwitcher.styled';
import { CypressFields } from '../../utils/enums/CypressFields';

// Emperio Autos: only show these currencies in the menu, in this order
const SHOWN_CURRENCIES = ['USD', 'NGN', 'GBP', 'EUR', 'CAD'];
const CURRENCY_FLAGS: Record<string, string> = {
  USD: '\u{1F1FA}\u{1F1F8}',
  NGN: '\u{1F1F3}\u{1F1EC}',
  GBP: '\u{1F1EC}\u{1F1E7}',
  EUR: '\u{1F1EA}\u{1F1FA}',
  CAD: '\u{1F1E8}\u{1F1E6}',
};

const CurrencySwitcher = () => {
  const { currencyCodeList, setSelectedCurrency, selectedCurrency } = useCurrency();

  const shownCurrencies = useMemo(
    () => SHOWN_CURRENCIES.filter(currencyCode => currencyCodeList.includes(currencyCode)),
    [currencyCodeList]
  );

  const currencySymbol = useMemo(() => getSymbolFromCurrency(selectedCurrency), [selectedCurrency]);

  return (
    <S.CurrencySwitcher>
      <S.Container>
        <S.SelectedConcurrency>{currencySymbol}</S.SelectedConcurrency>
        <S.Select
          name="currency_code"
          onChange={(event: { target: { value: string; }; }) => setSelectedCurrency(event.target.value)}
          value={selectedCurrency}
          data-cy={CypressFields.CurrencySwitcher}
        >
          {shownCurrencies.map(currencyCode => (
            <option key={currencyCode} value={currencyCode}>
              {`${CURRENCY_FLAGS[currencyCode] ?? ''} ${getSymbolFromCurrency(currencyCode) ?? ''} ${currencyCode}`}
            </option>
          ))}
        </S.Select>
        <S.Arrow />
      </S.Container>
    </S.CurrencySwitcher>
  );
};

export default CurrencySwitcher;
