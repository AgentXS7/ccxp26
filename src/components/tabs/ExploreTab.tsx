import type React from 'react';
import { CalendarPlus, Lock, MapPin, Plus, Search, Star } from 'lucide-react';
import { formatBRL, handleImgError } from '../../lib/utils';
import type { AttractionMeta, PlaceLikeEntry } from '../../types';
import { AnimeHeartIcon, CornerOrnaments, StarSparkleIcon } from '../ui/AnimeDecor';
import { CopyAddressButton, getCopyableAttractionAddress } from '../ui/CopyAddressButton';
import { PixelGhostSticker } from '../ui/GameStickers';
import { UserAvatar } from '../ui/UserAvatar';

interface ExploreTabProps {
  exploreQuery: string;
  setExploreQuery: (q: string) => void;
  exploreRegion: string;
  setExploreRegion: (r: string) => void;
  exploreCategory: string;
  setExploreCategory: (c: string) => void;
  exploreOnlyExtras: boolean;
  setExploreOnlyExtras: React.Dispatch<React.SetStateAction<boolean>>;
  exploreOnlyLiked: boolean;
  setExploreOnlyLiked: React.Dispatch<React.SetStateAction<boolean>>;
  regionsList: string[];
  categoriesList: string[];
  filteredAttractions: AttractionMeta[];
  excludedAttractions: AttractionMeta[];
  placeLikes: PlaceLikeEntry[];
  voterName: string;
  avatarPhoto?: string;
  userProfiles: Record<string, string>;
  peoplePerCar: number;
  compactCards: boolean;
  canEdit: boolean;
  onOpenAddPlace: () => void;
  onTogglePlaceLike: (e: React.MouseEvent, attractionId: string) => void;
  onAddToPersonalRoute: (attractionId: string) => void;
  onSelectAttraction: (attr: AttractionMeta) => void;
}

export function ExploreTab({
  exploreQuery,
  setExploreQuery,
  exploreRegion,
  setExploreRegion,
  exploreCategory,
  setExploreCategory,
  exploreOnlyExtras,
  setExploreOnlyExtras,
  exploreOnlyLiked,
  setExploreOnlyLiked,
  regionsList,
  categoriesList,
  filteredAttractions,
  excludedAttractions,
  placeLikes,
  voterName,
  avatarPhoto,
  userProfiles,
  peoplePerCar,
  compactCards,
  canEdit,
  onOpenAddPlace,
  onTogglePlaceLike,
  onAddToPersonalRoute,
  onSelectAttraction,
}: ExploreTabProps) {
  const normalizedMe = voterName.trim().toLowerCase();
  const getPhoto = (name: string) => {
    const k = name.trim().toLowerCase();
    return k === normalizedMe && avatarPhoto ? avatarPhoto : userProfiles[k];
  };

  return (
    <div className="space-y-5">
      {/* Cabeçalho & Filtros */}
      <div className="relative rounded-3xl hoyo-card hoyo-gold-hairline hoyo-shimmer-top p-4 sm:p-5 space-y-4">
        <CornerOrnaments />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
              <StarSparkleIcon className="w-4 h-4 text-gold" />
              Explorar Locais &amp; Favoritos do Grupo
            </h2>
            <p className="text-xs text-ink-muted mt-0.5">
              Dê{' '}
              <strong className="inline-flex items-center gap-1 text-[#F7A3A3]">
                <AnimeHeartIcon className="w-3.5 h-3.5" /> coração
              </strong>{' '}
              nos preferidos, sugira novos locais ou toque em{' '}
              <strong className="text-[#8AE5DB]">+ Roteiro</strong> para jogar no seu dia livre.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenAddPlace}
              className="inline-flex items-center gap-1.5 hoyo-accent-btn text-xs font-bold px-3.5 py-2 rounded-xl shadow-lg transition"
            >
              {canEdit ? <Plus className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5" />}
              <span>Adicionar Lugar</span>
            </button>

            <button
              type="button"
              onClick={() => setExploreOnlyLiked((v) => !v)}
              className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl border transition ${
                exploreOnlyLiked
                  ? 'bg-[#EC6B6B]/20 border-[#EC6B6B]/55 text-[#FFD0D0]'
                  : 'hoyo-card-inner text-ink-soft hover:border-[#EC6B6B]/40'
              }`}
            >
              <AnimeHeartIcon filled={exploreOnlyLiked} className="w-3.5 h-3.5" />
              Favoritos ({new Set(placeLikes.map((l) => l.attractionId)).size})
            </button>

            <button
              type="button"
              onClick={() => setExploreOnlyExtras((v) => !v)}
              className={`text-xs font-bold px-3.5 py-2 rounded-xl border transition ${
                exploreOnlyExtras
                  ? 'bg-gold/20 border-gold/45 text-gold-light'
                  : 'hoyo-card-inner text-ink-soft hover:border-gold/35'
              }`}
            >
              {exploreOnlyExtras ? 'Só Extras' : 'Extras / Dia Livre'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={exploreQuery}
              onChange={(e) => setExploreQuery(e.target.value)}
              placeholder="Buscar por nome, bairro, comida, museu..."
              className="w-full hoyo-card-inner rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand"
            />
          </div>

          <select
            value={exploreRegion}
            onChange={(e) => setExploreRegion(e.target.value)}
            className="hoyo-card-inner rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-brand"
          >
            {regionsList.map((reg) => (
              <option key={reg} value={reg} className="bg-surface">
                {reg === 'Todas' ? 'Todas as Regiões' : reg}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {categoriesList.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setExploreCategory(cat)}
              className={`shrink-0 text-xs font-semibold px-3 py-1.5 rounded-xl transition ${
                exploreCategory === cat
                  ? 'hoyo-accent-btn'
                  : 'hoyo-card-inner text-ink-muted hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de Atrações */}
      {filteredAttractions.length === 0 ? (
        <div className="rounded-2xl hoyo-card p-8 text-center space-y-2">
          <PixelGhostSticker className="w-12 h-12 mx-auto animate-sticker-float" />
          <p className="text-sm font-semibold text-ink-soft">
            Nenhum local encontrado com esses filtros. Até o fantasminha procurou!
          </p>
          <button
            type="button"
            onClick={() => {
              setExploreQuery('');
              setExploreRegion('Todas');
              setExploreCategory('Todas');
              setExploreOnlyExtras(false);
              setExploreOnlyLiked(false);
            }}
            className="text-xs font-bold text-brand-light hover:text-white"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredAttractions.map((attr) => {
            const likesForPlace = placeLikes.filter((l) => l.attractionId === attr.id);
            const isLikedByMe = normalizedMe
              ? likesForPlace.some((l) => l.voterName.trim().toLowerCase() === normalizedMe)
              : false;

            return (
              <div
                key={attr.id}
                onClick={() => onSelectAttraction(attr)}
                className="cursor-pointer rounded-2xl hoyo-card hover:border-gold/50 overflow-hidden transition flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`relative ${compactCards ? 'h-28' : 'h-40'} w-full bg-canvas`}
                  >
                    <img
                      src={attr.imageUrl}
                      alt={attr.name}
                      onError={handleImgError}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-canvas/25 to-transparent" />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold bg-canvas/82 backdrop-blur-md text-ink px-2.5 py-1 rounded-full border border-tint/30 truncate">
                        {attr.region}
                      </span>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md ${
                            attr.inOfficialRoute
                              ? 'bg-[#0E2424]/88 text-[#8AE5DB] border border-[#47C5B8]/40'
                              : 'bg-gold-ink/88 text-gold-light border border-gold/45'
                          }`}
                        >
                          {attr.inOfficialRoute ? 'No Roteiro' : 'Extra / Livre'}
                        </span>

                        <button
                          type="button"
                          onClick={(e) => onTogglePlaceLike(e, attr.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full backdrop-blur-md border text-xs font-extrabold transition active:scale-95 ${
                            isLikedByMe
                              ? 'bg-[#EC6B6B] border-[#FFA8A8] text-white shadow-lg'
                              : 'bg-canvas/85 border-tint/35 text-ink hover:border-[#EC6B6B]/60'
                          }`}
                          title="Curtir lugar preferido"
                        >
                          <AnimeHeartIcon filled={isLikedByMe} className="w-4 h-4" />
                          <span>{likesForPlace.length}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 pb-2">
                    <h3 className="text-base font-bold text-white">{attr.name}</h3>

                    <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs">
                      <span className="bg-chip text-ink-soft px-2 py-0.5 rounded-md">
                        {attr.category}
                      </span>
                      {attr.addedBy && (
                        <span className="hoyo-accent-pill px-2 py-0.5 rounded-md font-medium">
                          Sugestão de {attr.addedBy}
                        </span>
                      )}
                      {attr.rating && (
                        <span className="inline-flex items-center gap-1 text-gold-light font-semibold">
                          <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                          {attr.rating.toFixed(1)} ({attr.reviewsCount?.toLocaleString('pt-BR')})
                        </span>
                      )}
                      {attr.closedDays !== 'Não fecha' && (
                        <span className="text-[#F7A3A3] font-medium">• {attr.closedDays}</span>
                      )}
                    </div>

                    {attr.address && (
                      <div className="mt-2 flex items-center gap-1.5 text-[11px] text-ink-muted min-w-0">
                        <MapPin className="w-3 h-3 text-gold shrink-0" />
                        <span className="truncate">{attr.address}</span>
                        <CopyAddressButton address={getCopyableAttractionAddress(attr)} />
                      </div>
                    )}

                    <p className="text-xs text-ink-soft mt-2 line-clamp-2 leading-relaxed">
                      {attr.notes}
                    </p>

                    {likesForPlace.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-1 text-[11px]">
                        <AnimeHeartIcon className="w-3.5 h-3.5" />
                        {likesForPlace.map((like) => (
                          <span
                            key={like.id}
                            className="inline-flex items-center gap-1 bg-[#EC6B6B]/15 text-[#FFD0D0] border border-[#EC6B6B]/25 px-2 py-0.5 rounded-full font-medium"
                          >
                            <UserAvatar
                              photo={getPhoto(like.voterName)}
                              name={like.voterName}
                              sizeClass="w-4 h-4"
                              textClass="text-[9px]"
                            />
                            <span>{like.voterName}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-4 py-2.5 border-t border-tint/15 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <span className="truncate">
                    {attr.distanceKm > 0
                      ? `${attr.distanceKm} km da base • Uber ~${formatBRL(
                          attr.uberAvg / Math.max(1, peoplePerCar)
                        )}/p`
                      : 'São Paulo • Clique para detalhes'}
                  </span>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToPersonalRoute(attr.id);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg hoyo-accent-pill border hover:border-gold/60 transition"
                      title="Adicionar no seu roteiro pessoal"
                    >
                      {canEdit ? (
                        <CalendarPlus className="w-3 h-3" />
                      ) : (
                        <Lock className="w-3 h-3" />
                      )}
                      <span>+ Roteiro</span>
                    </button>

                    <span className="text-brand-light font-semibold">Ficha →</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Transparência: Locais Excluídos do Roteiro */}
      {excludedAttractions.length > 0 && (
        <div className="rounded-3xl hoyo-card p-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            Locais Fora do Roteiro Oficial (Motivo Documentado)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {excludedAttractions.map((ex) => (
              <div
                key={ex.id}
                className="rounded-2xl hoyo-card-inner p-3.5 space-y-1"
              >
                <p className="text-xs font-bold text-ink">{ex.name}</p>
                <p className="text-xs text-ink-muted leading-relaxed">{ex.excludedReason}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
