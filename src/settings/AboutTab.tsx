import { FileDown, Upload } from "lucide-react";
import { openUrl } from "@tauri-apps/plugin-opener";
import { GithubIcon } from "../icons";
import { SettingRow } from "./SettingRow";
import { t, useTranslation } from "../i18n";

interface AboutTabProps {
	appVersion: string;
	exportStatus: string;
	importStatus: string;
	handleExportSettings: () => void;
	handleImportSettings: () => void;
}

export function AboutTab({
	appVersion,
	exportStatus,
	importStatus,
	handleExportSettings,
	handleImportSettings
}: AboutTabProps) {
	useTranslation();
	const getExportLabel = () => {
		if (exportStatus === "exporting") return t("settings.about.exporting");
		if (exportStatus === "success") return t("settings.about.exported");
		if (exportStatus === "error") return t("ui.aboutTab.exportFailedTryAgain");
		return t("settings.about.export");
	};

	const getImportLabel = () => {
		if (importStatus === "importing") return t("settings.about.importing");
		if (importStatus === "success") return t("settings.about.imported");
		if (importStatus === "error") return t("ui.aboutTab.importFailedCheckTheFileAndTryAgain");
		return t("settings.about.import");
	};

	return (
		<div className="about-tab-container">
			<div className="about-header">
				<img
					src="/bloom.png"
					className="about-logo"
					alt={t("ui.aboutTab.bloomLogo")}
					draggable={false}
				/>
				<h1 className="about-title">Bloom</h1>
				<p className="about-version">{t("settings.about.version", { version: appVersion })}</p>
				<p className="about-credit">
					{t("settings.about.madeWith")} <span className="about-heart">❤️</span>{" "}
					{t("settings.about.by")}{" "}
					<button
						className="about-author"
						onClick={() => openUrl("https://github.com/eloymp")}
						title={t("settings.about.authorTitle")}
					>
						<GithubIcon size={12} />
						<span>{t("ui.aboutTab.author")}</span>
					</button>
				</p>
				<p className="about-based-on">{t("settings.about.basedOn")}</p>
			</div>

			<div className="setting-group-label">
				{t("settings.groups.data")}
			</div>
			<div className="setting-group">
				<SettingRow
					icon={FileDown}
					label={getExportLabel()}
					desc={t("settings.about.exportDesc")}
					action
					onClick={handleExportSettings}
				/>
				<SettingRow
					icon={Upload}
					label={getImportLabel()}
					desc={t("settings.about.importDesc")}
					action
					divider={false}
					onClick={handleImportSettings}
				/>
			</div>
		</div>
	);
}
