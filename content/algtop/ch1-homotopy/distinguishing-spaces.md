+++
title = "The Problem of Distinguishing Spaces"
weight = 1
template = "book/section.html"

[extra]
number = "1.1"
+++

<div class="statement statement--problem">
  <div class="statement__header">
    <span class="statement__kind">Problem</span>
    <span class="statement__title">(Telling two spaces apart)</span>
  </div>
  <div class="statement__body">

How can we rigorously prove that the circle $S^1$ and the closed disk $D^2$ are not homeomorphic, or that $\R^2$ is not homeomorphic to $\R^3$?

  </div>
  <aside class="statement__slogan">A negative statement requires an invariant.</aside>
</div>

<div class="statement statement--attempt">
  <div class="statement__header">
    <span class="statement__kind">Naive Attempt</span>
    <span class="statement__title">(Use point-set topological properties)</span>
  </div>
  <div class="statement__body">

Try to find a familiar point-set property—compactness, connectedness, Hausdorffness, or counting connected components—that holds for one space and fails for the other.

  </div>
</div>

<div class="statement statement--counterexample">
  <div class="statement__header">
    <span class="statement__kind">Obstacle / Counterexample</span>
    <span class="statement__title">(Point-set invariants run out quickly)</span>
  </div>
  <div class="statement__body">

Both $S^1$ and $D^2$ are compact, Hausdorff, and path-connected. Likewise, both $\R^2$ and $\R^3$ are non-compact, Hausdorff, locally compact, and path-connected. Standard point-set invariants cannot tell them apart.

Even if we try removing a single point—which separates $\R^1$ into two components—removing a point from either $\R^2$ or $\R^3$ leaves a path-connected space.

  </div>
</div>

<div class="statement statement--motivation">
  <div class="statement__header">
    <span class="statement__kind">Why This Definition?</span>
    <span class="statement__title">(Probing holes with loops)</span>
  </div>
  <div class="statement__body">

Notice *why* $\R^2 \setminus \{0\}$ feels different from $\R^3 \setminus \{0\}$: a loop wrapping around the origin in $\R^2 \setminus \{0\}$ gets snagged on the missing point and cannot be shrunk continuously to a constant loop, whereas in $\R^3 \setminus \{0\}$ we can lift the loop off the plane and shrink it to a point.

To turn this geometric intuition into a proof, we need a precise way to say when one continuous map can be "continuously deformed" into another.

  </div>
  <aside class="statement__slogan">Replace spaces with algebraic shadows.</aside>
</div>

<div class="statement statement--definition">
  <div class="statement__header">
    <span class="statement__kind">Definition</span>
    <span class="statement__number">1.1.1</span>
    <span class="statement__title">(Homotopy)</span>
  </div>
  <div class="statement__body">

Let $f, g \colon X \to Y$ be continuous maps between topological spaces. A <dfn>homotopy</dfn> from $f$ to $g$ is a continuous map
$$H \colon X \times [0, 1] \to Y$$
such that $H(x, 0) = f(x)$ and $H(x, 1) = g(x)$ for all $x \in X$.

  </div>
</div>

*(Draft placeholder: continue here with basepoints, why concatenating loops needs reparametrization, and how the fundamental group $\pi_1(X, x_0)$ emerges.)*
