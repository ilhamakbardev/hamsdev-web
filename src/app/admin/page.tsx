'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useTodayISO } from '@/lib/useClientDate';

type DataType = 'capabilities' | 'portfolio' | 'reports' | 'timeline' | 'footer' | 'vitals';

/** Tabs whose list order is meaningful, so rows can be dragged to reorder. */
const REORDERABLE: DataType[] = ['portfolio', 'timeline', 'footer', 'vitals'];

/**
 * Ordered list editor for string-array fields in the form (features, skills,
 * tags, coreObjectives). Rows can be added, removed, and dragged to reorder,
 * replacing the old comma-separated single text input.
 */
function ListEditor({
  label,
  addLabel,
  field,
  editingItem,
  setEditingItem,
  draggedIndex,
  onDragStart,
  onDragOver,
  onDragEnd,
  itemPlaceholder,
  itemTitle,
  emptyHint,
}: {
  label: string;
  addLabel: string;
  field: string;
  editingItem: Record<string, unknown> | null;
  setEditingItem: (item: Record<string, unknown> | null) => void;
  draggedIndex: number | null;
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDragEnd: () => void;
  itemPlaceholder: (index: number) => string;
  itemTitle: string;
  emptyHint: string;
}) {
  const items: string[] = (editingItem?.[field] as string[] | undefined) || [];
  const setItems = (next: string[]) => setEditingItem({ ...editingItem, [field]: next });

  // Tracks which row most recently appeared (add) or moved via the arrow
  // buttons, so the entrance animation replays on that row only, keyed into
  // the row's key to force a remount without disturbing the other rows (or
  // their input focus). A monotonic counter (ref) keeps tokens unique even on
  // rapid successive moves.
  const [moveToken, setMoveToken] = useState<{ index: number; token: number } | null>(null);
  const tokenCounter = useRef(0);
  const nextToken = () => ++tokenCounter.current;
  const tokenFor = (i: number) => (moveToken && moveToken.index === i ? moveToken.token : 0);

  const addItem = () => {
    setItems([...items, '']);
    setMoveToken({ index: items.length, token: nextToken() });
  };

  const removeItem = (i: number) => {
    setItems(items.filter((_, idx) => idx !== i));
    if (moveToken && moveToken.index === i) setMoveToken(null);
  };

  const moveItem = (i: number, dir: -1 | 1) => {
    const next = [...items];
    const target = i + dir;
    if (target < 0 || target >= next.length) return;
    [next[i], next[target]] = [next[target], next[i]];
    setItems(next);
    setMoveToken({ index: target, token: nextToken() });
  };

  return (
    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10 last:border-b-0 last:pb-0">
      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">{label}</label>
      </div>
      <div className="flex-1 w-full">
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] text-on-surface-variant/60 uppercase tracking-wider">
            Ordered list: drag the handle or use ↑ ↓ to adjust position
          </span>
          <button
            type="button"
            onClick={addItem}
            className="px-3 py-1.5 bg-[#111122]/60 border border-primary/30 text-primary hover:bg-primary/10 rounded text-[10px] font-bold transition-all cursor-pointer uppercase"
          >
            + {addLabel}
          </button>
        </div>

        <div className="space-y-2">
          {items.map((item, i) => (
            <div
              key={`${i}-${tokenFor(i)}`}
              className={`group flex items-center gap-1.5 p-2.5 bg-[#111122]/30 border border-outline-variant/20 rounded transition-all ${
                draggedIndex === i
                  ? 'opacity-40 border-dashed border-primary bg-primary/5 animate-list-drag'
                  : tokenFor(i) !== 0
                    ? 'animate-list-in'
                    : ''
              }`}
            >
              {/* Only the handle is draggable, so selecting input text is easy. */}
              <span
                draggable
                onDragStart={(e) => onDragStart(e, i)}
                onDragOver={(e) => onDragOver(e, i)}
                onDragEnd={onDragEnd}
                title="Drag to reorder"
                aria-label="Drag to reorder this row"
                className="material-symbols-outlined text-sm text-on-surface-variant/40 group-hover:text-primary transition-colors select-none cursor-grab active:cursor-grabbing touch-none"
              >
                drag_indicator
              </span>
              <input
                type="text"
                value={item}
                onChange={(e) => {
                  const next = [...items];
                  next[i] = e.target.value;
                  setItems(next);
                }}
                className="flex-1 min-w-0 bg-[#0c0c16] border border-outline-variant/20 focus:border-primary rounded px-2.5 py-1.5 text-xs text-white outline-none transition-all"
                placeholder={itemPlaceholder(i)}
              />
              <span className="flex items-center gap-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => moveItem(i, -1)}
                  disabled={i === 0}
                  className="p-1 rounded text-on-surface-variant/40 hover:text-primary hover:bg-primary/10 disabled:opacity-25 disabled:cursor-not-allowed transition-all cursor-pointer"
                  title="Move up"
                >
                  <span className="material-symbols-outlined text-sm leading-none">arrow_upward</span>
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(i, 1)}
                  disabled={i === items.length - 1}
                  className="p-1 rounded text-on-surface-variant/40 hover:text-primary hover:bg-primary/10 disabled:opacity-25 disabled:cursor-not-allowed transition-all cursor-pointer"
                  title="Move down"
                >
                  <span className="material-symbols-outlined text-sm leading-none">arrow_downward</span>
                </button>
              </span>
              <button
                type="button"
                onClick={() => removeItem(i)}
                className="text-red-400/70 hover:text-red-300 hover:bg-red-500/10 p-1 rounded transition-all cursor-pointer shrink-0"
                title={itemTitle}
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>
          ))}
          {items.length === 0 && (
            <p className="text-[10px] text-on-surface-variant/40">{emptyHint}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const todayISO = useTodayISO();
  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);
  const [activeTab, setActiveTab] = useState<DataType>('capabilities');
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Live source-of-truth status per data type: 'seed' | 'blob' | 'seed-newer' | 'legacy'.
  const [seedStatus, setSeedStatus] = useState<Record<string, string> | null>(null);

  // Form State
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Drag and Drop State
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const updatedData = [...data];
    const draggedItem = updatedData[draggedIndex];
    updatedData.splice(draggedIndex, 1);
    updatedData.splice(index, 0, draggedItem);

    setDraggedIndex(index);
    setData(updatedData);
  };

  const handleDragEnd = () => {
    if (draggedIndex !== null) {
      setDraggedIndex(null);
      handleSaveAll(data);
    }
  };

  // Drag state for the ordered list fields inside the form (features,
  // skills, tags, coreObjectives). One shared set of handlers covers
  // every list, keyed by the field name.
  const [draggedList, setDraggedList] = useState<{ field: string; index: number } | null>(null);

  const handleListDragStart = (field: string, e: React.DragEvent, index: number) => {
    setDraggedList({ field, index });
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleListDragOver = (field: string, e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (!editingItem || !draggedList || draggedList.field !== field || draggedList.index === index) return;

    const items = [...((editingItem[field] as string[]) || [])];
    const dragged = items[draggedList.index];
    items.splice(draggedList.index, 1);
    items.splice(index, 0, dragged);

    setDraggedList({ field, index });
    setEditingItem({ ...editingItem, [field]: items });
  };

  const handleListDragEnd = () => {
    setDraggedList(null);
  };

  // Which row (if any) of the given list is currently being dragged.
  const draggedIndexFor = (field: string) =>
    draggedList && draggedList.field === field ? draggedList.index : null;

  useEffect(() => {
    // Verify auth session
    fetch('/api/admin/auth')
      .then((res) => res.json())
      .then((data) => {
        if (!data.authenticated) {
          router.push('/login');
        } else {
          setAuthorized(true);
          setChecking(false);
        }
      })
      .catch(() => {
        router.push('/login');
      });
  }, [router]);

  const fetchStatus = async () => {
    try {
      const res = await fetch('/api/admin/status');
      if (res.ok) setSeedStatus(await res.json());
    } catch {
      /* keep last known status */
    }
  };

  const fetchData = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/${activeTab}`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      } else {
        setMessage({ text: `Failed to load ${activeTab} data`, type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'Error connecting to the API', type: 'error' });
    } finally {
      setLoading(false);
      // Refresh git-seed sync status alongside the loaded data.
      fetchStatus();
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth', { method: 'DELETE' });
      router.push('/login');
    } catch (error) {
      console.error('Logout error', error);
    }
  };

  // Fetch data whenever activeTab changes (also refreshes seed sync status).
  useEffect(() => {
    if (!authorized) return;
    fetchData();
  }, [activeTab, authorized]);

  const handleResetToGitSeed = async () => {
    if (!confirm(`Reset "${activeTab}" stored data and return to the git-tracked seed?`)) return;
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/${activeTab}`, { method: 'DELETE' });
      if (res.ok) {
        setMessage({ text: 'Data reset to git seed', type: 'success' });
        await fetchData();
        await fetchStatus();
      } else {
        const errorJson = await res.json();
        setMessage({ text: errorJson.error || 'Failed to reset data', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'Error connecting to the API for reset', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAll = async (currentData: any[]) => {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/${activeTab}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentData),
      });
      if (res.ok) {
        setMessage({ text: 'Data saved successfully to local files!', type: 'success' });
        setData(currentData);
        fetchStatus();
        // Clear message after 3 seconds
        setTimeout(() => setMessage(null), 3000);
      } else {
        const errorJson = await res.json();
        setMessage({ text: errorJson.error || 'Failed to save data', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'Error connecting to the API for saving', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (item: any, index: number) => {
    setEditingItem(JSON.parse(JSON.stringify(item))); // Deep copy
    setEditingIndex(index);
    setIsEditing(true);
  };

  const startNew = () => {
    const newItem = getEmptyItem(activeTab);
    setEditingItem(newItem);
    setEditingIndex(null);
    setIsEditing(true);
  };

  const handleDelete = (index: number) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    const updatedData = [...data];
    updatedData.splice(index, 1);
    setData(updatedData);
    handleSaveAll(updatedData);
  };

  const saveItemForm = () => {
    if (!editingItem) return;

    const id = (editingItem.id || '').trim();

    if (!id) {
      alert('ID is required');
      return;
    }

    // IDs are public URL slugs for portfolio/reports and React keys everywhere,
    // so they must stay unique. Skip the row being edited so re-saving an
    // unchanged item doesn't collide with itself.
    const duplicate = data.some((item, i) => item.id === id && i !== editingIndex);
    if (duplicate) {
      alert(`Item ID "${id}" is already used by another record. IDs must be unique.`);
      return;
    }

    const nextItem: Record<string, unknown> = { ...editingItem, id };

    // liveUrl/repoUrl are optional in the interface, and the writer serializes
    // the payload verbatim, so a field left blank must be dropped rather than
    // written out as an empty string on every record.
    for (const key of ['liveUrl', 'repoUrl'] as const) {
      const raw = nextItem[key];
      const trimmed = typeof raw === 'string' ? raw.trim() : '';
      if (trimmed) {
        nextItem[key] = trimmed;
      } else {
        delete nextItem[key];
      }
    }

    // List fields are edited as ordered rows; drop rows that were left
    // blank so empty strings never persist.
    for (const key of ['features', 'skills', 'tags', 'coreObjectives'] as const) {
      if (Array.isArray(nextItem[key])) {
        nextItem[key] = (nextItem[key] as unknown[])
          .map((f) => (typeof f === 'string' ? f.trim() : f))
          .filter((f): f is string => typeof f === 'string' && f.length > 0);
      }
    }

    const updatedData = [...data];
    if (editingIndex !== null) {
      // Edit existing
      updatedData[editingIndex] = nextItem;
    } else {
      // Add new
      updatedData.push(nextItem);
    }

    setData(updatedData);
    setIsEditing(false);
    setEditingItem(null);
    setEditingIndex(null);

    // Save to server
    handleSaveAll(updatedData);
  };

  const getEmptyItem = (type: DataType) => {
    switch (type) {
      case 'capabilities':
        return {
          id: '',
          title: '',
          label: '',
          icon: 'web_asset',
          skills: [],
          theme: 'primary',
        };
      case 'portfolio':
        return {
          id: '',
          title: '',
          description: '',
          longDescription: '',
          image: '',
          arch: '',
          core: '',
          tags: [],
          theme: 'primary',
          flagship: false,
          features: [],
          liveUrl: '',
          repoUrl: '',
        };
      case 'reports':
        return {
          id: '',
          title: '',
          date: new Date().toISOString().split('T')[0],
          readTime: '5 MIN',
          tag: 'SYSTEM',
          description: '',
          longDescription: '',
          image: '',
          icon: 'terminal',
          theme: 'primary',
          featured: false,
          author: 'SYSTEM',
          sections: [],
        };
      case 'timeline':
        return {
          id: '',
          role: '',
          company: '',
          period: '',
          description: '',
          tags: [],
          theme: 'primary',
          status: '[CURRENT]',
          coreObjectives: [],
          systemImpact: '',
        };
      case 'footer':
        return {
          id: '',
          label: '',
          url: '',
          page: 'all',
        };
      case 'vitals':
        return {
          id: '',
          label: '',
          value: '',
          icon: 'terminal',
          theme: 'primary',
        };
    }
  };

  if (checking) {
    return (
      <div className="min-h-screen bg-[#0A0A14] flex items-center justify-center font-mono text-primary">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs uppercase tracking-widest animate-pulse">Verifying Credentials...</p>
        </div>
      </div>
    );
  }

  if (!authorized) return null;

  return (
    <div className="min-h-screen bg-[#0A0A14] text-white font-mono flex flex-col">
      {/* Admin Navbar */}
      <header className="h-20 bg-surface/40 backdrop-blur-xl border-b border-outline-variant/20 px-8 flex items-center justify-between shadow-[0_4px_30px_rgba(0,0,0,0.3)] shrink-0">
        <div className="flex items-center gap-4">
          <span className="text-[10px] bg-primary/20 text-primary border border-primary/30 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
            KERNEL_ADMIN
          </span>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary-container to-secondary bg-clip-text text-transparent">
            NEURAL_OS // BACKSTAGE
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-on-surface-variant/60 hidden sm:inline">vicase312@gmail.com</span>
          <button
            onClick={handleLogout}
            className="px-4 py-2 border border-red-500/30 text-red-400 hover:bg-red-500/10 rounded text-xs font-bold transition-all cursor-pointer uppercase"
          >
            TERMINATE_SESSION
          </button>
        </div>
      </header>

      {/* Main Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar / Tabs */}
        <aside className="w-64 bg-[#0e0e1c] border-r border-outline-variant/10 flex flex-col p-6 gap-2 shrink-0">
          <div className="text-[10px] text-on-surface-variant/40 tracking-widest uppercase mb-4 pl-3">
            DATA_SCHEMAS
          </div>
          {(['capabilities', 'portfolio', 'reports', 'timeline', 'footer', 'vitals'] as DataType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setIsEditing(false);
                setEditingItem(null);
              }}
              className={`w-full text-left px-4 py-3 rounded-lg text-xs font-bold transition-all uppercase tracking-wider flex items-center justify-between group cursor-pointer ${
                activeTab === tab
                  ? 'bg-primary-container/20 text-primary border-l-2 border-primary'
                  : 'text-on-surface-variant/70 hover:text-white hover:bg-surface-container-low/30'
              }`}
            >
              <span>{tab.replace('_', ' ')}</span>
              <span className={`material-symbols-outlined text-sm opacity-50 group-hover:opacity-100 transition-opacity`}>
                {tab === 'capabilities'
                  ? 'psychology'
                  : tab === 'portfolio'
                  ? 'work'
                  : tab === 'reports'
                  ? 'description'
                  : tab === 'footer'
                  ? 'link'
                  : tab === 'vitals'
                  ? 'monitor_heart'
                  : 'timeline'}
              </span>
            </button>
          ))}
        </aside>

        {/* Content Area */}
        <main className="flex-1 flex flex-col p-8 overflow-y-auto relative">
          {message && (
            <div
              className={`fixed top-24 right-8 z-50 p-4 rounded-lg shadow-[0_10px_50px_rgba(0,0,0,0.5)] border min-w-[320px] md:min-w-[380px] max-w-[32rem] backdrop-blur-md animate-in fade-in slide-in-from-top-4 duration-300 ${
                message.type === 'success'
                  ? 'bg-green-500/15 border-green-500/30 text-green-400'
                  : 'bg-red-500/15 border-red-500/30 text-red-400'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">
                  {message.type === 'success' ? 'check_circle' : 'gpp_maybe'}
                </span>
                <span className="text-xs uppercase font-bold tracking-wider">{message.text}</span>
              </div>
            </div>
          )}

          {seedStatus && !isEditing && (seedStatus[activeTab] === 'seed-newer' || seedStatus[activeTab] === 'legacy') && (
            <div
              className={`mb-6 p-4 rounded-lg border backdrop-blur-md flex flex-col md:flex-row md:items-center gap-3 justify-between ${
                seedStatus[activeTab] === 'seed-newer'
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                  : 'bg-primary/5 border-primary/30 text-primary'
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="material-symbols-outlined text-sm mt-0.5 shrink-0">sync_alt</span>
                <div className="space-y-1">
                  <p className="text-xs uppercase font-bold tracking-wider">
                    {seedStatus[activeTab] === 'seed-newer' ? 'GIT_SEED_UPDATE_DETECTED' : 'LEGACY_STORED_DATA'}
                  </p>
                  <p className="text-[11px] opacity-80 leading-relaxed">
                    {seedStatus[activeTab] === 'seed-newer'
                      ? 'The git-tracked seed is newer than your stored overrides, so the app is serving the seed data. Saving now re-baselines it as the new stored version.'
                      : 'The stored override predates git-version tracking and is currently being served. Reset to adopt the git seed, or open an item and save to re-baseline it.'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleResetToGitSeed}
                className="shrink-0 px-4 py-2 border border-current rounded text-[10px] font-bold uppercase tracking-wider hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
              >
                RESET_TO_GIT_SEED
              </button>
            </div>
          )}

          {isEditing ? (
            /* Editing Form Mode */
            <div className="w-full space-y-6 animate-in fade-in duration-200">
              <div className="flex justify-between items-center border-b border-outline-variant/10 pb-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setEditingItem(null);
                    }}
                    className="p-1 border border-outline-variant/30 hover:border-primary rounded text-on-surface-variant hover:text-primary transition-all cursor-pointer flex items-center"
                  >
                    <span className="material-symbols-outlined text-lg">arrow_back</span>
                  </button>
                  <h2 className="text-lg font-bold uppercase tracking-wide">
                    {editingIndex !== null ? 'EDITING_ITEM' : 'NEW_ITEM'} // {activeTab}
                  </h2>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setEditingItem(null);
                    }}
                    className="px-4 py-2 border border-outline-variant/30 text-on-surface-variant hover:text-white rounded text-xs font-bold transition-all cursor-pointer"
                  >
                    CANCEL
                  </button>
                  <button
                    onClick={saveItemForm}
                    className="px-5 py-2 bg-primary-container text-on-primary-container hover:scale-[1.02] active:scale-[0.98] rounded text-xs font-bold transition-all cursor-pointer shadow-[0_0_15px_rgba(0,219,233,0.15)]"
                  >
                    SAVE_CHANGES
                  </button>
                </div>
              </div>

              {/* Dynamic form fields depending on activeTab */}
              <div className="flex flex-col gap-6 bg-surface/30 backdrop-blur border border-outline-variant/10 p-8 rounded-lg">
                {/* ID (Unique key) */}
                <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                  <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                    <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">ID (Unique key)</label>
                  </div>
                  <div className="flex-1 w-full">
                    <input
                      type="text"
                      value={editingItem.id || ''}
                      onChange={(e) => setEditingItem({ ...editingItem, id: e.target.value })}
                      className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white placeholder-on-surface-variant/20 outline-none transition-all"
                      placeholder="e.g. cloud-interface"
                    />
                    {editingIndex !== null && ['portfolio', 'reports'].includes(activeTab) && (
                      <p className="text-[10px] text-amber-400/80 mt-1.5 flex items-start gap-1">
                        <span className="material-symbols-outlined text-[12px] leading-none mt-px">warning</span>
                        <span>
                          This ID is the public URL: <span className="font-bold">/{activeTab}/{editingItem.id || '…'}</span>
                          {' '}Renaming it breaks any existing link to the old address.
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Title / Role */}
                {!['footer', 'vitals'].includes(activeTab) && (
                  <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                    <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                      <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Title / Role</label>
                    </div>
                    <div className="flex-1 w-full">
                      <input
                        type="text"
                        value={editingItem.title || editingItem.role || ''}
                        onChange={(e) => {
                          if (activeTab === 'timeline') {
                            setEditingItem({ ...editingItem, role: e.target.value });
                          } else {
                            setEditingItem({ ...editingItem, title: e.target.value });
                          }
                        }}
                        className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                        placeholder="Enter title or role"
                      />
                    </div>
                  </div>
                )}

                {/* Theme Selector */}
                {activeTab !== 'footer' && (
                  <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                    <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                      <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Theme Option</label>
                    </div>
                    <div className="flex-1 w-full">
                      <select
                        value={editingItem.theme || 'primary'}
                        onChange={(e) => setEditingItem({ ...editingItem, theme: e.target.value })}
                        className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                      >
                        <option value="primary">Primary</option>
                        <option value="secondary">Secondary</option>
                        {['portfolio', 'timeline'].includes(activeTab) && <option value="tertiary">Tertiary</option>}
                      </select>
                    </div>
                  </div>
                )}

                {activeTab === 'vitals' && (
                  <>
                    {/* Label */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Label</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.label || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, label: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white placeholder-on-surface-variant/20 outline-none transition-all"
                          placeholder="e.g. Experience Age"
                        />
                        <p className="text-[10px] text-on-surface-variant/40 mt-1.5">
                          Row name on the left side of the vitals card.
                        </p>
                      </div>
                    </div>

                    {/* Value */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Value</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.value || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, value: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white placeholder-on-surface-variant/20 outline-none transition-all"
                          placeholder="e.g. 8.4 YEARS"
                        />
                        <p className="text-[10px] text-on-surface-variant/40 mt-1.5">
                          Accented text on the right. Shown exactly as typed.
                        </p>
                      </div>
                    </div>

                    {/* Icon Name */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10 last:border-b-0 last:pb-0">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Icon Name (Material Symbols)</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.icon || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, icon: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white placeholder-on-surface-variant/20 outline-none transition-all"
                          placeholder="e.g. terminal, hub, psychology"
                        />
                      </div>
                    </div>
                  </>
                )}

                {activeTab === 'footer' && (
                  <>
                    {/* Menu Name */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Menu Name</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.label || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, label: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white placeholder-on-surface-variant/20 outline-none transition-all"
                          placeholder="e.g. GITHUB"
                        />
                        <p className="text-[10px] text-on-surface-variant/40 mt-1.5">
                          Text shown in the footer, exactly as typed.
                        </p>
                      </div>
                    </div>

                    {/* URL Redirect */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">URL Redirect</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.url || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, url: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white placeholder-on-surface-variant/20 outline-none transition-all"
                          placeholder="e.g. https://github.com/username"
                        />
                        <p className="text-[10px] text-on-surface-variant/40 mt-1.5">
                          Full URL (https://…) opens in a new tab. Internal paths (/docs, /#handshake) navigate in-app.
                        </p>
                      </div>
                    </div>

                    {/* Shown On */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10 last:border-b-0 last:pb-0">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Shown On</label>
                      </div>
                      <div className="flex-1 w-full">
                        <select
                          value={editingItem.page || 'all'}
                          onChange={(e) => setEditingItem({ ...editingItem, page: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                        >
                          <option value="all">All pages (shared)</option>
                          <option value="home">Home only</option>
                          <option value="logs">Execution Logs only</option>
                          <option value="reports">Reports only</option>
                        </select>
                        <p className="text-[10px] text-on-surface-variant/40 mt-1.5">
                          Page-specific links are accented differently from the shared ones.
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {/* DataType-Specific Fields */}
                {activeTab === 'capabilities' && (
                  <>
                    {/* Label (Sub-header) */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Label (Sub-header)</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.label || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, label: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="e.g. L0_INTERFACE"
                        />
                      </div>
                    </div>

                    {/* Icon Name */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Icon Name (Material Symbols)</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.icon || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, icon: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="e.g. web_asset, psychology"
                        />
                      </div>
                    </div>

                    {/* Skills */}
                    <ListEditor
                      label="Skills"
                      addLabel="ADD_SKILL"
                      field="skills"
                      editingItem={editingItem}
                      setEditingItem={setEditingItem}
                      draggedIndex={draggedIndexFor('skills')}
                      onDragStart={(e, i) => handleListDragStart('skills', e, i)}
                      onDragOver={(e, i) => handleListDragOver('skills', e, i)}
                      onDragEnd={handleListDragEnd}
                      itemPlaceholder={(i) => `Skill ${i + 1}`}
                      itemTitle="Remove skill"
                      emptyHint="No skills yet. Click + ADD_SKILL to add one."
                    />
                  </>
                )}

                {activeTab === 'portfolio' && (
                  <>
                    {/* Architecture (arch) */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Architecture (arch)</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.arch || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, arch: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="e.g. NEXTJS_NEURAL_ROUTING"
                        />
                      </div>
                    </div>

                    {/* Core Stack (core) */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Core Stack (core)</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.core || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, core: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="e.g. React 19 / Canvas"
                        />
                      </div>
                    </div>

                    {/* Image Path */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Image Path</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.image || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, image: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="e.g. /images/project.png"
                        />
                      </div>
                    </div>

                    {/* Live Demo URL */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Live Demo URL</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="url"
                          value={editingItem.liveUrl || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, liveUrl: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white placeholder-on-surface-variant/20 outline-none transition-all"
                          placeholder="e.g. https://my-project.vercel.app"
                        />
                        <p className="text-[10px] text-on-surface-variant/40 mt-1.5">
                          Optional. Adds a LAUNCH_LIVE_BUILD button on the project detail page. Leave blank to hide it.
                        </p>
                      </div>
                    </div>

                    {/* Source Repository URL */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Repository URL</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="url"
                          value={editingItem.repoUrl || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, repoUrl: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white placeholder-on-surface-variant/20 outline-none transition-all"
                          placeholder="e.g. https://github.com/user/repo"
                        />
                        <p className="text-[10px] text-on-surface-variant/40 mt-1.5">
                          Optional. Adds a VIEW_SOURCE button on the project detail page. Leave blank to hide it.
                        </p>
                      </div>
                    </div>

                    {/* Flagship Project */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Flagship Status</label>
                      </div>
                      <div className="flex-1 w-full">
                        <label className="flex items-center gap-3 px-3 py-2 bg-[#111122]/40 border border-outline-variant/30 rounded w-full cursor-pointer hover:border-primary/50 transition-all select-none">
                          <input
                            type="checkbox"
                            checked={editingItem.flagship || false}
                            onChange={(e) => setEditingItem({ ...editingItem, flagship: e.target.checked })}
                            className="w-4 h-4 rounded accent-primary bg-black/40 border border-outline-variant/30"
                          />
                          <span className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase">Flagship Project</span>
                        </label>
                      </div>
                    </div>

                    {/* Short Description */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Short Description</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.description || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="Brief project highlight"
                        />
                      </div>
                    </div>

                    {/* Long Description */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Long Description</label>
                      </div>
                      <div className="flex-1 w-full">
                        <textarea
                          rows={4}
                          value={editingItem.longDescription || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, longDescription: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2 text-xs text-white outline-none transition-all resize-y font-sans"
                          placeholder="In-depth details about architecture, performance, etc."
                        />
                      </div>
                    </div>

                    {/* Tags */}
                    <ListEditor
                      label="Tags"
                      addLabel="ADD_TAG"
                      field="tags"
                      editingItem={editingItem}
                      setEditingItem={setEditingItem}
                      draggedIndex={draggedIndexFor('tags')}
                      onDragStart={(e, i) => handleListDragStart('tags', e, i)}
                      onDragOver={(e, i) => handleListDragOver('tags', e, i)}
                      onDragEnd={handleListDragEnd}
                      itemPlaceholder={(i) => `Tag ${i + 1}`}
                      itemTitle="Remove tag"
                      emptyHint="No tags yet. Click + ADD_TAG to add one."
                    />

                    {/* Features / Components: dynamic list (add / remove / drag to reorder) */}
                    <ListEditor
                      label="Features / Components"
                      addLabel="ADD_FEATURE"
                      field="features"
                      editingItem={editingItem}
                      setEditingItem={setEditingItem}
                      draggedIndex={draggedIndexFor('features')}
                      onDragStart={(e, i) => handleListDragStart('features', e, i)}
                      onDragOver={(e, i) => handleListDragOver('features', e, i)}
                      onDragEnd={handleListDragEnd}
                      itemPlaceholder={(i) => `Feature ${i + 1}`}
                      itemTitle="Remove feature"
                      emptyHint="No features yet. Click + ADD_FEATURE to add one."
                    />
                  </>
                )}

                {activeTab === 'reports' && (
                  <>
                    {/* Date */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Date</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.date || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder={`e.g. ${todayISO}`}
                        />
                      </div>
                    </div>

                    {/* Read Time */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Read Time</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.readTime || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, readTime: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="e.g. 5 MIN"
                        />
                      </div>
                    </div>

                    {/* Tag Category */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Tag Category</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.tag || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, tag: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="e.g. NEURAL_LOG / SYSTEM"
                        />
                      </div>
                    </div>

                    {/* Author */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Author</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.author || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, author: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="Author Name"
                        />
                      </div>
                    </div>

                    {/* Image Path (Optional) */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Image Path (Optional)</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.image || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, image: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="/images/report.jpg"
                        />
                      </div>
                    </div>

                    {/* Icon (Optional) */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Icon (Optional)</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.icon || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, icon: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="terminal"
                        />
                      </div>
                    </div>

                    {/* Featured Report */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Featured Status</label>
                      </div>
                      <div className="flex-1 w-full">
                        <label className="flex items-center gap-3 px-3 py-2 bg-[#111122]/40 border border-outline-variant/30 rounded w-full cursor-pointer hover:border-primary/50 transition-all select-none">
                          <input
                            type="checkbox"
                            checked={editingItem.featured || false}
                            onChange={(e) => setEditingItem({ ...editingItem, featured: e.target.checked })}
                            className="w-4 h-4 rounded accent-primary bg-black/40 border border-outline-variant/30"
                          />
                          <span className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase">Featured Report</span>
                        </label>
                      </div>
                    </div>

                    {/* Short Description */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Short Description</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.description || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="Brief summary"
                        />
                      </div>
                    </div>

                    {/* Long Description */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Long Description</label>
                      </div>
                      <div className="flex-1 w-full">
                        <textarea
                          rows={4}
                          value={editingItem.longDescription || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, longDescription: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2 text-xs text-white outline-none transition-all resize-y font-sans"
                          placeholder="Article intro body content"
                        />
                      </div>
                    </div>

                    {/* Report Sections Manager */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10 last:border-b-0 last:pb-0">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Article Sections</label>
                      </div>
                      <div className="flex-1 w-full">
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-[10px] text-on-surface-variant/60 uppercase tracking-wider">Configure report paragraphs</span>
                          <button
                            type="button"
                            onClick={() => {
                              const secs = editingItem.sections || [];
                              setEditingItem({
                                ...editingItem,
                                sections: [...secs, { title: '', content: '' }],
                              });
                            }}
                            className="px-3 py-1.5 bg-[#111122]/60 border border-primary/30 text-primary hover:bg-primary/10 rounded text-[10px] font-bold transition-all cursor-pointer uppercase"
                          >
                            + ADD_SECTION
                          </button>
                        </div>

                        <div className="space-y-4">
                          {(editingItem.sections || []).map((sec: any, sIdx: number) => (
                            <div key={sIdx} className="p-4 bg-[#111122]/30 border border-outline-variant/20 rounded relative">
                              <button
                                type="button"
                                onClick={() => {
                                  const secs = [...(editingItem.sections || [])];
                                  secs.splice(sIdx, 1);
                                  setEditingItem({ ...editingItem, sections: secs });
                                }}
                                className="absolute top-2 right-2 text-red-400 hover:text-red-300 font-bold text-xs"
                              >
                                REMOVE
                              </button>
                              <div className="grid grid-cols-1 gap-3">
                                <div className="space-y-1">
                                  <label className="text-[9px] text-on-surface-variant/60 tracking-wider uppercase block">Section Header</label>
                                  <input
                                    type="text"
                                    value={sec.title || ''}
                                    onChange={(e) => {
                                      const secs = [...(editingItem.sections || [])];
                                      secs[sIdx].title = e.target.value;
                                      setEditingItem({ ...editingItem, sections: secs });
                                    }}
                                    className="w-full bg-[#0c0c16] border border-outline-variant/20 focus:border-primary rounded px-2.5 py-1.5 text-xs text-white outline-none"
                                    placeholder="e.g. 01. INITIALIZATION_LOGS"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[9px] text-on-surface-variant/60 tracking-wider uppercase block">Section Body Content</label>
                                  <textarea
                                    rows={3}
                                    value={sec.content || ''}
                                    onChange={(e) => {
                                      const secs = [...(editingItem.sections || [])];
                                      secs[sIdx].content = e.target.value;
                                      setEditingItem({ ...editingItem, sections: secs });
                                    }}
                                    className="w-full bg-[#0c0c16] border border-outline-variant/20 focus:border-primary rounded px-2.5 py-1.5 text-xs text-white outline-none font-sans"
                                    placeholder="Enter detailed content..."
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {activeTab === 'timeline' && (
                  <>
                    {/* Company */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Company</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.company || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, company: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="e.g. Google / Startup Inc"
                        />
                      </div>
                    </div>

                    {/* Work Period */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Work Period</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.period || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, period: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="e.g. 2024 - PRESENT"
                        />
                      </div>
                    </div>

                    {/* Status */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Status</label>
                      </div>
                      <div className="flex-1 w-full">
                        <select
                          value={editingItem.status || '[CURRENT]'}
                          onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                        >
                          <option value="[CURRENT]">[CURRENT]</option>
                          <option value="[ARCHIVED]">[ARCHIVED]</option>
                          <option value="[HISTORY]">[HISTORY]</option>
                        </select>
                      </div>
                    </div>

                    {/* Timeline Overview Description */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">Overview Description</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.description || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="Role summary"
                        />
                      </div>
                    </div>

                    {/* System Impact */}
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 pb-5 border-b border-outline-variant/10">
                      <div className="w-full md:w-1/5 md:shrink-0 md:pt-2">
                        <label className="text-[10px] text-on-surface-variant/80 tracking-wider uppercase block">System Impact</label>
                      </div>
                      <div className="flex-1 w-full">
                        <input
                          type="text"
                          value={editingItem.systemImpact || ''}
                          onChange={(e) => setEditingItem({ ...editingItem, systemImpact: e.target.value })}
                          className="w-full bg-[#111122]/60 border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary rounded px-3 py-2.5 text-xs text-white outline-none transition-all"
                          placeholder="e.g. Accelerated neural logic runtime by 45%"
                        />
                      </div>
                    </div>

                    {/* Tags */}
                    <ListEditor
                      label="Tags"
                      addLabel="ADD_TAG"
                      field="tags"
                      editingItem={editingItem}
                      setEditingItem={setEditingItem}
                      draggedIndex={draggedIndexFor('tags')}
                      onDragStart={(e, i) => handleListDragStart('tags', e, i)}
                      onDragOver={(e, i) => handleListDragOver('tags', e, i)}
                      onDragEnd={handleListDragEnd}
                      itemPlaceholder={(i) => `Tag ${i + 1}`}
                      itemTitle="Remove tag"
                      emptyHint="No tags yet. Click + ADD_TAG to add one."
                    />

                    {/* Core Objectives */}
                    <ListEditor
                      label="Core Objectives"
                      addLabel="ADD_OBJECTIVE"
                      field="coreObjectives"
                      editingItem={editingItem}
                      setEditingItem={setEditingItem}
                      draggedIndex={draggedIndexFor('coreObjectives')}
                      onDragStart={(e, i) => handleListDragStart('coreObjectives', e, i)}
                      onDragOver={(e, i) => handleListDragOver('coreObjectives', e, i)}
                      onDragEnd={handleListDragEnd}
                      itemPlaceholder={(i) => `Objective ${i + 1}`}
                      itemTitle="Remove objective"
                      emptyHint="No core objectives yet. Click + ADD_OBJECTIVE to add one."
                    />
                  </>
                )}
              </div>
            </div>
          ) : (
            /* Items List Mode */
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-outline-variant/10 pb-4">
                <div>
                  <h2 className="text-xl font-bold uppercase tracking-wider">{activeTab} Manager</h2>
                  <p className="text-xs text-on-surface-variant/60 uppercase mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                    Modifying {data.length} records in `src/data/{activeTab}.ts`
                    {REORDERABLE.includes(activeTab) && (
                      <span className="inline-flex items-center gap-1 text-primary/70 font-bold tracking-wider">
                        <span className="material-symbols-outlined text-[12px]">drag_indicator</span>
                        DRAG_ROWS_TO_REORDER
                      </span>
                    )}
                  </p>
                </div>
                <button
                  onClick={startNew}
                  className="bg-primary-container text-on-primary-container px-4 py-2.5 rounded font-bold hover:scale-[1.02] active:scale-[0.98] transition-transform text-xs cursor-pointer shadow-[0_0_15px_rgba(0,219,233,0.15)] flex items-center gap-1.5 uppercase"
                >
                  <span className="material-symbols-outlined text-sm font-bold">add</span>
                  <span>NEW_RECORD</span>
                </button>
              </div>

              {loading && data.length === 0 ? (
                <div className="py-20 flex justify-center items-center">
                  <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : data.length === 0 ? (
                <div className="py-20 text-center border border-dashed border-outline-variant/30 rounded-lg">
                  <span className="material-symbols-outlined text-4xl text-on-surface-variant/40 mb-2">folder_open</span>
                  <p className="text-xs text-on-surface-variant/60 uppercase">No records found. Create one to begin.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {data.map((item, index) => (
                    <div
                      key={item.id || index}
                      draggable={REORDERABLE.includes(activeTab)}
                      onDragStart={(e) => handleDragStart(e, index)}
                      onDragOver={(e) => handleDragOver(e, index)}
                      onDragEnd={handleDragEnd}
                      className={`bg-surface/20 border border-outline-variant/10 hover:border-outline-variant/30 rounded-lg p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all duration-300 shadow-[0_2px_10px_rgba(0,0,0,0.1)] hover:shadow-[0_2px_20px_rgba(0,219,233,0.02)] ${
                        draggedIndex === index ? 'opacity-30 border-dashed border-primary bg-primary/5 scale-[0.98]' : ''
                      } ${REORDERABLE.includes(activeTab) ? 'cursor-grab active:cursor-grabbing' : ''}`}
                    >
                      {REORDERABLE.includes(activeTab) && (
                        <div className="text-on-surface-variant/40 hover:text-primary transition-colors cursor-grab select-none shrink-0 self-center hidden md:block pr-2">
                          <span className="material-symbols-outlined select-none pointer-events-none">drag_indicator</span>
                        </div>
                      )}
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] bg-secondary/15 text-secondary px-2 py-0.5 rounded font-bold tracking-wider font-mono">
                            {item.id || `idx-${index}`}
                          </span>
                          <span className="text-[10px] uppercase font-bold tracking-wide text-on-surface-variant/60">
                            {activeTab === 'footer'
                              ? `Shown on: ${item.page === 'all' ? 'All pages' : item.page}`
                              : `Theme: ${item.theme}`}
                          </span>
                          {activeTab === 'portfolio' && item.liveUrl && (
                            <a
                              href={item.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={item.liveUrl}
                              className="text-[10px] text-primary/80 hover:text-primary flex items-center gap-0.5 uppercase font-bold tracking-wide transition-colors"
                            >
                              <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                              Live
                            </a>
                          )}
                          {activeTab === 'portfolio' && item.repoUrl && (
                            <a
                              href={item.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={item.repoUrl}
                              className="text-[10px] text-on-surface-variant/60 hover:text-primary flex items-center gap-0.5 uppercase font-bold tracking-wide transition-colors"
                            >
                              <span className="material-symbols-outlined text-[12px]">code</span>
                              Repo
                            </a>
                          )}
                        </div>
                        <h3 className="font-bold text-sm tracking-wide text-white">
                          {item.label || item.title || item.role || 'Untitled'}
                        </h3>
                        <p className="text-xs text-on-surface-variant/70 line-clamp-2 max-w-2xl font-sans">
                          {activeTab === 'footer'
                            ? item.url || 'No URL set.'
                            : activeTab === 'vitals'
                            ? item.value || 'No value set.'
                            : item.description || item.company || 'No description provided.'}
                        </p>
                      </div>

                      <div className="flex gap-2.5 shrink-0 self-end md:self-center">
                        <button
                          onClick={() => startEdit(item, index)}
                          className="px-4 py-2 border border-primary/30 text-primary hover:bg-primary/10 rounded text-xs font-bold transition-all cursor-pointer flex items-center gap-1 uppercase"
                        >
                          <span className="material-symbols-outlined text-xs">edit</span>
                          <span>EDIT</span>
                        </button>
                        <button
                          onClick={() => handleDelete(index)}
                          className="px-4 py-2 border border-red-500/30 text-red-400 hover:bg-red-500/10 rounded text-xs font-bold transition-all cursor-pointer flex items-center gap-1 uppercase"
                        >
                          <span className="material-symbols-outlined text-xs">delete</span>
                          <span>DELETE</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
