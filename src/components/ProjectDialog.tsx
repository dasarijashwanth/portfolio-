"use client";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import type { ProjectItem } from "@/data/portfolio";

export default function ProjectDialog({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  return (
    <Dialog
      isOpen={Boolean(project)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      width={720}
      maxHeight="85dvh"
      purpose="info"
    >
      {project && (
        <div>
          <DialogHeader
            title={project.name}
            subtitle={`${project.categoryLabel} · ${project.year} · ${project.status}`}
            onOpenChange={(open) => {
              if (!open) onClose();
            }}
            hasDivider
          />
          <div className="mt-4 grid gap-4">
            <p className="text-[15.5px] text-[var(--color-text-secondary)]">
              {project.summary}
            </p>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {project.metrics.map((m) => (
                <Card key={m.k} variant="muted" padding={3}>
                  <span className="block text-[12px] text-[var(--color-text-secondary)]">
                    {m.k}
                  </span>
                  <b className="text-[15.5px] font-semibold">{m.v}</b>
                </Card>
              ))}
            </div>

            <div>
              <b className="mb-2 block text-[15px]">Architecture &amp; Outcomes</b>
              <ul className="list-disc space-y-1.5 pl-5 text-[14.5px] text-[var(--color-text-secondary)]">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <Badge key={s} variant="neutral" label={s} />
              ))}
            </div>

            {(project.liveUrl || project.repoUrl) && (
              <div className="flex flex-wrap gap-2.5 pt-2">
                {project.liveUrl && (
                  <Button
                    variant="primary"
                    label="Open Live App"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                )}
                {project.repoUrl && (
                  <Button
                    variant="secondary"
                    label="View on GitHub"
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </Dialog>
  );
}
