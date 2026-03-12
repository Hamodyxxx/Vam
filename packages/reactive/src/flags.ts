export const enum ReactiveFlags {
  None         = 0,
  Mutable      = 1,
  Watching     = 2,
  RecursedCheck = 4,
  Recursed     = 8,
  Dirty        = 16,
  Pending      = 32,
}