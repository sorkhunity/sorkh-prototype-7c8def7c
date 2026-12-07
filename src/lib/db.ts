// Global offline-first localStorage/in-memory db client required by platform spec

const listeners: Record<string, Array<() => void>> = {};

function notify(collection: string) {
  if (listeners[collection]) {
    listeners[collection].forEach(cb => cb());
  }
}

export const db = {
  async list(collection: string, opts?: { limit?: number; offset?: number; where?: Record<string, any>; order?: { field: string; dir: 'asc' | 'desc' } }) {
    try {
      const raw = localStorage.getItem(`skate_db_${collection}`);
      let rows = raw ? JSON.parse(raw) : [];
      if (opts?.where) {
        rows = rows.filter((r: any) => {
          return Object.entries(opts.where!).every(([k, v]) => r[k] === v);
        });
      }
      if (opts?.order) {
        const { field, dir } = opts.order;
        rows.sort((a: any, b: any) => {
          if (a[field] < b[field]) return dir === 'asc' ? -1 : 1;
          if (a[field] > b[field]) return dir === 'asc' ? 1 : -1;
          return 0;
        });
      }
      if (opts?.limit !== undefined) {
        const offset = opts.offset || 0;
        rows = rows.slice(offset, offset + opts.limit);
      }
      return rows;
    } catch {
      return [];
    }
  },

  async query(collection: string, opts?: { limit?: number; offset?: number; where?: Record<string, any>; search?: { q: string; fields: string[] }; order?: { field: string; dir: 'asc' | 'desc' } }) {
    try {
      const raw = localStorage.getItem(`skate_db_${collection}`);
      let rows = raw ? JSON.parse(raw) : [];
      if (opts?.where) {
        rows = rows.filter((r: any) => {
          return Object.entries(opts.where!).every(([k, v]) => r[k] === v);
        });
      }
      if (opts?.search && opts.search.q) {
        const q = opts.search.q.trim().toLowerCase();
        const fields = opts.search.fields;
        rows = rows.filter((r: any) => {
          return fields.some(f => String(r[f] || '').toLowerCase().includes(q));
        });
      }
      const total = rows.length;
      if (opts?.order) {
        const { field, dir } = opts.order;
        rows.sort((a: any, b: any) => {
          if (a[field] < b[field]) return dir === 'asc' ? -1 : 1;
          if (a[field] > b[field]) return dir === 'asc' ? 1 : -1;
          return 0;
        });
      }
      const limit = opts?.limit || rows.length;
      const offset = opts?.offset || 0;
      const paged = rows.slice(offset, offset + limit);
      return { rows: paged, total, limit, offset };
    } catch {
      return { rows: [], total: 0, limit: 10, offset: 0 };
    }
  },

  async get(collection: string, id: string) {
    const rows = await db.list(collection);
    return rows.find((r: any) => r.id === id) || null;
  },

  async insert(collection: string, data: any) {
    const raw = localStorage.getItem(`skate_db_${collection}`);
    const rows = raw ? JSON.parse(raw) : [];
    const now = new Date().toISOString();
    const newRow = {
      id: 'row_' + Math.random().toString(36).substring(2, 9),
      created_at: now,
      updated_at: now,
      ...data
    };
    rows.unshift(newRow);
    localStorage.setItem(`skate_db_${collection}`, JSON.stringify(rows));
    notify(collection);
    return newRow;
  },

  async update(collection: string, id: string, patch: any) {
    const raw = localStorage.getItem(`skate_db_${collection}`);
    let rows = raw ? JSON.parse(raw) : [];
    let updatedRow = null;
    rows = rows.map((r: any) => {
      if (r.id === id) {
        updatedRow = {
          ...r,
          ...patch,
          updated_at: new Date().toISOString()
        };
        return updatedRow;
      }
      return r;
    });
    localStorage.setItem(`skate_db_${collection}`, JSON.stringify(rows));
    notify(collection);
    return updatedRow;
  },

  async remove(collection: string, id: string) {
    const raw = localStorage.getItem(`skate_db_${collection}`);
    let rows = raw ? JSON.parse(raw) : [];
    rows = rows.filter((r: any) => r.id !== id);
    localStorage.setItem(`skate_db_${collection}`, JSON.stringify(rows));
    notify(collection);
    return true;
  },

  subscribe(collection: string, cb: () => void) {
    if (!listeners[collection]) {
      listeners[collection] = [];
    }
    listeners[collection].push(cb);
    return () => {
      listeners[collection] = listeners[collection].filter(fn => fn !== cb);
    };
  }
};

export const auth = {
  async me() {
    return {
      actorId: 'profile_arya_1',
      role: 'owner'
    };
  }
};
