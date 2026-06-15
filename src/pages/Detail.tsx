import { useParams, useSearchParams } from 'react-router';

import { PageLayout } from '../shared/layout/page-layout/PageLayout';

export const Detail = () => {
  const [searchParams] = useSearchParams();
  const { id } = useParams();


  return (
    <PageLayout title='Detalhes'>
      Detail {id} {searchParams.get('filter')}
    </PageLayout>
  );
};

/* Essa página não tem uma funcionalidade específica, ela só é uma mistura de Pagelayout com os title de detalhes. Uma página de detalhes. */