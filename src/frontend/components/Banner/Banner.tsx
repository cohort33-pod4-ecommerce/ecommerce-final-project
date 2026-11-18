// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import Link from 'next/link';
import * as S from './Banner.styled';

const Banner = () => {
  return (
    <S.Banner>
      <S.ImageContainer>
        <S.BannerImg />
      </S.ImageContainer>
      <S.TextContainer>
        <S.Title>Find Your Perfect Drive</S.Title>
        <S.Subtitle>Quality Cars. Exceptional Experience.</S.Subtitle>
        <Link href="#hot-products"><S.GoShoppingButton>Explore Our Cars</S.GoShoppingButton></Link>
      </S.TextContainer>
    </S.Banner>
  );
};

export default Banner;
