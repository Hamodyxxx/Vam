import { ReactiveFlags } from "./flags"

export type Link = {
	sub: ReactiveNode;
	dep: ReactiveNode;
	prevDep?: Link;
	nextDep?: Link;
	prevSub?: Link;
	nextSub?: Link;
	version: number;
}

export type ReactiveNode = {
	flags: ReactiveFlags;
	deps?: Link;
	depsTail?: Link;
	subs?: Link;
	subsTail?: Link;
};

export type Stack<T> = {
  value: T
  prev: Stack<T> | undefined
}