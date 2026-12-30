import { useState } from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { QueryStatus } from '../../components/QueryStatus';
import {
  DeactivateCategoryDialog,
  NewCategoryDialog,
  useCategories,
  type Category,
} from '../../features/categories';
import { PageHeader } from '../PageHeader';

export default function CategoriesPage() {
  const categories = useCategories();
  const [creating, setCreating] = useState(false);
  const [toDeactivate, setToDeactivate] = useState<Category | null>(null);

  return (
    <>
      <PageHeader
        title="Categorías"
        description="Organiza tus movimientos con categorías del sistema y personalizadas."
        action={
          <Button onClick={() => setCreating(true)}>
            <Icon name="plus" size={18} />
            Nueva categoría
          </Button>
        }
      />

      <QueryStatus query={categories} loading="Cargando tus categorías…" />

      {categories.data?.length === 0 && (
        <div className="rounded-panel border border-dashed border-line bg-white p-10 text-center">
          <h2 className="text-lg font-bold">Aún no hay categorías</h2>
          <p className="mt-1 text-sm text-muted">Crea la primera para organizar tus gastos.</p>
        </div>
      )}

      {categories.data && categories.data.length > 0 && (
        <ul className="divide-y divide-line rounded-panel border border-line bg-white shadow-[0_2px_4px_#203b2810]">
          {categories.data.map((category) => (
            <li key={category.id} className="flex min-h-18 items-center gap-3 px-4 py-3 sm:px-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-brand-soft text-brand">
                <Icon name="tag" size={19} />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-bold break-words">{category.name}</h2>
                <p className="text-sm text-muted">{category.idUser === null ? 'Del sistema' : 'Personalizada'}</p>
              </div>
              {category.idUser !== null && (
                <Button variant="secondary" onClick={() => setToDeactivate(category)}>
                  Desactivar
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}

      {creating && <NewCategoryDialog onClose={() => setCreating(false)} />}
      {toDeactivate && <DeactivateCategoryDialog category={toDeactivate} onClose={() => setToDeactivate(null)} />}
    </>
  );
}
