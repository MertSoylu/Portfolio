// Site verisi engellenmiş ya da kotası dolmuş tarayıcıda storage erişimi hata fırlatır.
// Tercih ve önbellek kaydı siteyi çökertmemeli: okuma null, yazma false döner.
const safeStorage = (getStorage) => ({
  get(key) {
    try {
      return getStorage().getItem(key);
    } catch {
      return null;
    }
  },
  /** Yazılabildiyse true döner. */
  set(key, value) {
    try {
      getStorage().setItem(key, value);
      return true;
    } catch {
      return false;
    }
  },
  remove(key) {
    try {
      getStorage().removeItem(key);
    } catch {
      /* silinecek kayıt da yok */
    }
  },
});

export const local = safeStorage(() => window.localStorage);
export const session = safeStorage(() => window.sessionStorage);
