package com.internhub.backend.dto;

public class DashboardStats {

    private int applied;
    private int saved;
    private int interviews;
    private int selected;

    public DashboardStats() {
    }

    public DashboardStats(int applied, int saved, int interviews, int selected) {
        this.applied = applied;
        this.saved = saved;
        this.interviews = interviews;
        this.selected = selected;
    }

    public int getApplied() {
        return applied;
    }

    public void setApplied(int applied) {
        this.applied = applied;
    }

    public int getSaved() {
        return saved;
    }

    public void setSaved(int saved) {
        this.saved = saved;
    }

    public int getInterviews() {
        return interviews;
    }

    public void setInterviews(int interviews) {
        this.interviews = interviews;
    }

    public int getSelected() {
        return selected;
    }

    public void setSelected(int selected) {
        this.selected = selected;
    }
}
